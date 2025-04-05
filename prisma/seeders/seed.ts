import { PrismaClient } from "@prisma/client";
import { userseeder } from "./UserSeeder";

const prisma = new PrismaClient();

async function main() {
    const getUserSeeder = await userseeder();
    await prisma.user.createMany({
        data : getUserSeeder
    });
}

main().catch(error =>{
    console.log(error);
    process.exit(1);    
}).finally(() =>{
    prisma.$disconnect();
})