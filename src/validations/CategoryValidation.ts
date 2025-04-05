import { z } from 'zod';
import { Prisma, PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const storeCategoryValidation = z.object({
    user_id: z.number().int().positive("Invalid User Id"),
    name: z.string().nonempty("category name is required").min(3),
    slug: z.string().nonempty("Slug is required").min(3)
});

export const validateUserId = async (user_id:number): Promise<void> =>{
    const user = await prisma.user.findFirst({
        where:{id:user_id}
    });
    if (!user) {
        throw new Error("User ID does not exist");
    }
}