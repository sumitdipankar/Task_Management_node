"use strict";
// import { text } from "express";
// import { Pool } from "pg";
Object.defineProperty(exports, "__esModule", { value: true });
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
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient({
    log: ["query", "error"]
});
exports.default = prisma;
