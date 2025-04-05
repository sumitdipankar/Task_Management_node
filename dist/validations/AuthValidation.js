"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginValidation = exports.registrationValidation = void 0;
const zod_1 = require("zod");
exports.registrationValidation = zod_1.z.object({
    name: zod_1.z.string().nonempty("Name is required").min(3, "Name must be at least 3 characters").max(50, "Name cannot be greater than 50 characters"),
    email: zod_1.z.string().nonempty("Email is required").email("Invalid email"),
    password: zod_1.z.string().nonempty("Password is required").min(6, "Password must be at least 6 characters"),
    profile: zod_1.z.string().optional(),
    status: zod_1.z.boolean().default(true),
});
exports.loginValidation = zod_1.z.object({
    email: (0, zod_1.string)().email("Invalid email"),
    password: (0, zod_1.string)()
});
