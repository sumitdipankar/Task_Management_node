import {string, z} from 'zod'

export const registrationValidation = z.object({
    name: z.string().nonempty("Name is required").min(3, "Name must be at least 3 characters").max(50, "Name cannot be greater than 50 characters"),
    email: z.string().nonempty("Email is required").email("Invalid email"),
    password : z.string().nonempty("Password is required").min(6, "Password must be at least 6 characters"),
    profile: z.string().optional(),
    status: z.boolean().default(true),
});

export const loginValidation = z.object({
    email: string().email("Invalid email"),
    password: string()
});