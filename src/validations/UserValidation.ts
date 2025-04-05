import {string, z} from "zod";
export const userValidation = z.object({
    name: z.string().nonempty("name is required").min(3).max(50),
    email: z.string().nonempty("email is required").email(),
    password: z.string().nonempty("password is required"),    
});