"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userValidation = void 0;
const zod_1 = require("zod");
exports.userValidation = zod_1.z.object({
    name: zod_1.z.string().nonempty("name is required").min(3).max(50),
    email: zod_1.z.string().nonempty("email is required").email(),
    password: zod_1.z.string().nonempty("password is required"),
});
