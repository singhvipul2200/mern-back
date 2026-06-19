const {z} = require("zod");

signupSchema = z.object({
    email: z.string().email(),
    password: z.string()
})