const Joi = require("joi");

const createUserSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(3)
        .max(100)
        .required(),

    email: Joi.string()
        .email()
        .lowercase()
        .required(),

    password: Joi.string()
        .min(8)
        .max(128)
        .required(),

    mobileNumber: Joi.string()
        .pattern(/^\+?[1-9]\d{9,14}$/)
        .required()
        .messages({
            "string.pattern.base":
                "Please enter a valid international phone number",
        }),

    role: Joi.string()
        .valid(
            "SUPER_ADMIN",
            "SUB_ADMIN",
            "HR",
            "SUPPORT",
            "STUDENT"
        )
        .required(),
});

module.exports = {
    createUserSchema,
};