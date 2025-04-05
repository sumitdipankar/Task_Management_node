// import { text } from "express";
// import { Pool } from "pg";

// const user = process.env.DB_USER;
// const host = process.env.DB_HOST;
// const name = process.env.DB_NAME;
// const password = process.env.DB_PASSWORD;
// const port = process.env.DB_PORT;

// const pool = new Pool({
//     user: user,
//     host: host,
//     database: name,
//     password: password,
//     port: Number(port)
// });

// const query = (text: string, params?: any[]) => pool.query(text, params);


import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
    log: ["query", "error"]
});


export default prisma;