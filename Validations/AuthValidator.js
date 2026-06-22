const {z} = require("zod");

class AuthValidator {
    constructor() {
        this.signupSchema = z.strictObject({
            name: z
                .string({
                    error: (issue) =>
                        issue.input === undefined
                            ? "Name is required"
                            : "Name must be a string",
                })
                .trim()
                .min(3, {error: "Name must be at least 3 characters"})
                .max(50, {error: "Name cannot exceed 50 characters"})
                .regex(/^[a-zA-Z\s]+$/, {error: "Name must contain only letters and spaces"}),

            email: z
                .email({error: "Invalid email address"})
                .trim()
                .toLowerCase()
                .max(250, {error: "Email cannot exceed 250 characters"}),

            password: z
                .string({
                    error: (issue) =>
                        issue.input === undefined
                            ? "Password is required"
                            : "Password must be a string",
                })
                .min(8, {error: "Password must be at least 8 characters"})
                .max(128, {error: "Password cannot exceed 128 characters"})
                .regex(/[A-Z]/, {error: "Password must contain at least one uppercase letter"})
                .regex(/[!@#$%^&*(),.?":{}|<>]/, {error: "Password must contain at least one special character"}),
        });

        this.loginSchema = z.strictObject({
            email: z
                .email({error: "Invalid email address"})
                .trim()
                .toLowerCase(),

            password: z
                .string({
                    error: (issue) =>
                        issue.input === undefined
                            ? "Password is required"
                            : "Password must be a string",
                })
                .min(1, {error: "Password is required"}),
        });

        this.otpVerificationSchema = z.strictObject({
            email: z
                .email({error: "Invalid email address"})
                .trim()
                .toLowerCase(),

            otp: z
                .string({
                    error: (issue) =>
                        issue.input === undefined
                            ? "OTP is required"
                            : "OTP must be a string",
                })
                .trim()
                .regex(/^\d{6}$/, {error: "OTP must contain exactly 6 digits"}),
        });
    }

    validateSignupReq(body) {
        return this.#validate(this.signupSchema, body);
    }

    validateLoginReq(body) {
        return this.#validate(this.loginSchema, body);
    }

    validateOtpVerificationReq(body) {
        return this.#validate(this.otpVerificationSchema, body);
    }

    #validate(schema, body) {
        if (!body || typeof body !== "object") {
            return {
                validated: false,
                errors: {body: "Request body is required"},
                data: null,
            };
        }

        const result = schema.safeParse(body);

        if (!result.success) {
            const errors = {};
            result.error.issues.forEach((issue) => {
                const field = issue.path.join(".");
                if (!errors[field]) errors[field] = issue.message;
            });
            return {validated: false, errors, data: null};
        }

        return {validated: true, errors: null, data: result.data};
    }
}

module.exports = new AuthValidator();