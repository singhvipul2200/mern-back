const OtpRepository = require('../repositories/OtpRepository');
const OtpGenerator = require('otp-generator');
const bcrypt = require('bcrypt');
const getLocalDateTime = require('../Utils/localDateTime');
const AppError = require('../errors/AppError');
const {HttpStatusCode} = require("axios");

const OTP_TTL_MS = 10 * 60 * 1000;
const SEND_BLOCK_MS = 30 * 60 * 1000;
const VERIFY_BLOCK_MS = 30 * 60 * 1000;
const MAX_SEND_ATTEMPTS = 10;
const MAX_FAILED_ATTEMPTS = 3;

class OtpService {
    async _createOtpPair() {
        const raw = OtpGenerator.generate(6, {
            digits: true,
            lowerCaseAlphabets: false,
            upperCaseAlphabets: false,
            specialChars: false,
        });
        const hashed = await bcrypt.hash(raw, 10);
        return {raw, hashed};
    }

    async _sendOtp(email) {
        const now = Date.now();
        let record = await OtpRepository.findByEmail(email);
        const {raw, hashed} = await this._createOtpPair();

        if (!record) {
            await OtpRepository.create({
                email,
                otp: hashed,
                expiredAt: new Date(now + OTP_TTL_MS),
                generateAttempts: 1,
                lastSentAt: new Date(now),
            });
            return raw;
        }

        if (record.sendBlockedUntil && record.sendBlockedUntil.getTime() <= now) {
            record.sendBlockedUntil = null;
            record.generateAttempts = 0;
        }

        if (record.sendBlockedUntil && record.sendBlockedUntil.getTime() > now) {
            throw new AppError(
                `Too many OTP requests. You are blocked until ${getLocalDateTime(record.sendBlockedUntil)}.`,
                429,
                "TOO_MANY_ATTEMPTS"
            );
        }

        record.generateAttempts += 1;

        if (record.generateAttempts >= MAX_SEND_ATTEMPTS) {
            record.sendBlockedUntil = new Date(now + SEND_BLOCK_MS);
        }

        record.otp = hashed;
        record.expiredAt = new Date(now + OTP_TTL_MS);
        record.lastSentAt = new Date(now);
        record.failedAttempts = 0;
        record.verificationBlockedUntil = null;

        await record.save();
        return raw;
    }

    async generateOtp(email) {
        return this._sendOtp(email);
    }

    async reGenerateOtp(email) {
        const record = await OtpRepository.findByEmail(email);

        if (!record) {
            throw new AppError(
                `No OTP record found for ${email}. Please request an OTP first.`,
                404
            );
        }

        return this._sendOtp(email);
    }

    async validateOtp(email, rawOtp) {
        const now = Date.now();
        const record = await OtpRepository.findByEmail(email);

        if (!record) {
            throw new AppError(
                `No OTP found for ${email}. Please request one first.`,
                404, "OTP_NOT_FOUND"
            );
        }

        if (
            record.verificationBlockedUntil &&
            record.verificationBlockedUntil.getTime() <= now
        ) {
            record.verificationBlockedUntil = null;
            record.failedAttempts = 0;
        }

        if (
            record.verificationBlockedUntil &&
            record.verificationBlockedUntil.getTime() > now
        ) {
            throw new AppError(
                `Too many failed attempts. Verification blocked until ${getLocalDateTime(record.verificationBlockedUntil)}. You may request a new OTP.`,
                429, "TOO_MANY_ATTEMPTS"
            );
        }

        if (record.expiredAt.getTime() < now) {
            throw new AppError(`OTP has expired. Please request a new one.`, HttpStatusCode.Gone, "EXPIRED");
        }

        const isMatch = await bcrypt.compare(rawOtp.toString(), record.otp);

        if (!isMatch) {
            record.failedAttempts += 1;

            if (record.failedAttempts >= MAX_FAILED_ATTEMPTS) {
                record.verificationBlockedUntil = new Date(now + VERIFY_BLOCK_MS);
                await record.save();

                throw new AppError(
                    `Too many failed attempts. Verification blocked until ${getLocalDateTime(record.verificationBlockedUntil)}. You may request a new OTP.`,
                    429, "TOO_MANY_FAILED_ATTEMPTS"
                );
            }

            await record.save();

            const remaining = MAX_FAILED_ATTEMPTS - record.failedAttempts;

            throw new AppError(
                `Invalid OTP. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining before verification is blocked.`,
                HttpStatusCode.Unauthorized, "INVALID_OTP"
            );
        }

        await OtpRepository.deleteByEmail(email);
        return true;
    }
}

module.exports = new OtpService();