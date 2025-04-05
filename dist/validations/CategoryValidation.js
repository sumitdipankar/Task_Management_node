"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUserId = exports.storeCategoryValidation = void 0;
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
exports.storeCategoryValidation = zod_1.z.object({
    user_id: zod_1.z.number().int().positive("Invalid User Id"),
    name: zod_1.z.string().nonempty("category name is required").min(3),
    slug: zod_1.z.string().nonempty("Slug is required").min(3)
});
const validateUserId = async (user_id) => {
    const user = await prisma.user.findFirst({
        where: { id: user_id }
    });
    if (!user) {
        throw new Error("User ID does not exist");
    }
};
exports.validateUserId = validateUserId;
