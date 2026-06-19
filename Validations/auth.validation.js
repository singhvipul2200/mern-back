const {z} = require("zod");

const signupSchema = z.object({
    fullName: z
        .string({
            required_error: "Full name is required",
            invalid_type_error: "Full name must be a string"
        })
        .trim()
        .min(1, "Full name cannot be empty")
        .regex(
            /^[a-zA-Z\s]+$/,
            "Full name can only contain letters and spaces"
        ),

    email: z
        .string({
            required_error: "Email is required",
            invalid_type_error: "Email must be a string"
        })
        .trim()
        .min(1, "Email cannot be empty")
        .email("Please enter a valid email address"),

    password: z
        .string({
            required_error: "Password is required",
            invalid_type_error: "Password must be a string"
        })
        .min(8, "Password must be at least 8 characters long"),
    otp: z.string()
});

const sendOtpSchema = z.object({
    email: z
        .string({
            required_error: "Email is required"
        })
        .trim()
        .min(1, "Email cannot be empty")
        .email("Please enter a valid email address")
});

const loginSchema = z.object({
    email: z
        .string({
            required_error: "Email is required"
        })
        .trim()
        .min(1, "Email cannot be empty")
        .email("Please enter a valid email address"),

    password: z
        .string({
            required_error: "Password is required"
        })
        .min(1, "Password cannot be empty")
});

module.exports = {
    signupSchema,
    loginSchema,
    sendOtpSchema
}