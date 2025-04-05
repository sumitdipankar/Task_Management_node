import { NextFunction, Request, Response } from "express";
import bcrypt from 'bcrypt';
import { PrismaClient } from "@prisma/client";
import logger from "../../../utils/logger";
import { registrationValidation, loginValidation } from "../../../validations/AuthValidation";
import { sendError } from "../../../utils/errorHandler";
import { sendSuccess } from "../../../utils/successHandler";
import prisma from "../../../config/database";
import { error } from "winston";
import jwt from 'jsonwebtoken';

class AuthController{
    protected prisma: PrismaClient;    
    constructor(){
        this.prisma = new PrismaClient()
    }
    static async register(request:Request, response:Response, next:NextFunction){
       try {        
            const payload = request.body;
            const validator = registrationValidation.parse(payload);
            const salt = bcrypt.genSaltSync(10);
            payload.password = bcrypt.hashSync(payload.password, salt);
            payload.status = true
            const user = await prisma.user.create({
                data:payload
            });
            sendSuccess(response, "User registration successful", payload, 201);
       } catch (error) {
        logger.error(`An error occurred while registration: ${error.message}`);
        return sendError(response, error);
       }
    }

    static async login(request:Request, response:Response){
        try {
            const payload = request.body;
            const validator = loginValidation.parse(payload);
            const user = await prisma.user.findUnique({
                where:{
                    email : payload.email
                }
            });
            if(user){
                if(!bcrypt.compareSync(payload.password, user.password)){
                    return sendError(response, "Invalid Credential",401);
                }
            }
            const userData = {
                id:user.id,
                name:user.name,
                email:user.email,                
            }
            const token = jwt.sign(userData, process.env.JWT_SECRET,{
                expiresIn:"60m"
            })
            sendSuccess(response, "user login successfully", user, 200, token);
        } catch (error) {
            return sendError(response, error);
            logger.error(`An error occured while login: ${error.message}`);
        }
    }
}
export default AuthController;