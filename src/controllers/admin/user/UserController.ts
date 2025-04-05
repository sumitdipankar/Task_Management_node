import { Request, Response, NextFunction } from "express";
import { Prisma, PrismaClient } from "@prisma/client";
import logger from "../../../utils/logger";
import { sendError } from "../../../utils/errorHandler";
import { sendSuccess } from "../../../utils/successHandler";
import prisma from "../../../config/database";
import bcrypt from "bcrypt";
import { userValidation } from "../../../validations/UserValidation";
import { parse } from "uuid";

class UserController{
   protected prisma: PrismaClient;
   constructor(){
    this.prisma = new PrismaClient()
   }

   static async index(request:any, response:any, next:NextFunction){
        try {
            const userData=await prisma.user.findMany();
            return sendSuccess(response,"user list", userData, 200);
        } catch (error) {
            logger.error(`An error occurred while getting list of user: ${error.message}`);
            return sendError(response, error);
        }
   }

   static async store(request:any, response:any, next:NextFunction){
        try {
            
        } catch (error) {
            logger.error(`An error occurred adding user: ${error.message}`);
            return sendError(response, error);
        }
   }

    static async show(request:any, response:any, next:NextFunction){
        try {
            const id = parseInt(request.params.id);
            const userDetails = await prisma.user.findFirst({
                where:{
                    id:id
                }
            });
            return sendSuccess(response, "user details", userDetails, 200);
        } catch (error) {
            logger.error(`An error occurred while getting user details: ${error.message}`);
            return sendError(response, error);
        }
    }

    static async update(request:any, response:any, next:NextFunction){
        try {
            const id = parseInt(request.params.id);
            const payload = request.body;
            userValidation.parse(payload);
            const salt = bcrypt.genSaltSync(10);
            payload.password = bcrypt.hashSync(payload.password,salt);
            const updateUser = await prisma.user.update({
                where:{id:id},
                data:payload
            });
            return sendSuccess(response, "User updated successfully", updateUser, 200);
        } catch (error) {
            logger.error(`An error occurred while updating user: ${error.message}`);
            return sendError(response, error);
        }
   }

    static async destroy(request:any, response:any, next:NextFunction){
        try {
            const id = parseInt(request.params.id);
            const user = await prisma.user.findFirst({
                where:{id:id}
            });
            if(!user){
                return sendError(response, "User not found", 404);
            }
            await prisma.user.delete({
                where:{id:id}
            });
           return sendSuccess(response, "User deleted successfully", user, 200);
        } catch (error) {
            logger.error(`An error occurred while delete user: ${error.message}`);
            return sendError(response, error);
        }
    }

    static async changeStatus(request:any, response:any, next:NextFunction){
        try {
            const id = parseInt(request.params.id);
            var status=null;
            const user = await prisma.user.findFirst({
                where:{id:id}
            });
            if(!user){
                return sendError(response, "User not found", 404);
            }
            if(user.status == true){
                 status = false;
            }else{
                 status = true
            }
            const chagedStatus = await prisma.user.update({
                where:{id:id},
                data:{status:status}
            });
            return sendSuccess(response, "User status has been changesd successfully", [], 200);
        } catch (error) {
            logger.error(`An error occurred while changing user status: ${error.message}`);
            return sendError(response, error);
        }
    }
}

export default UserController;