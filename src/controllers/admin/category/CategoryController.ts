import { Request, Response, NextFunction } from "express";
import { sendError } from "../../../utils/errorHandler";
import { sendSuccess } from "../../../utils/successHandler";
import logger from "../../../utils/logger";
import { Prisma, PrismaClient } from "@prisma/client";
import prisma from "../../../config/database";
import { storeCategoryValidation, validateUserId } from "../../../validations/CategoryValidation";

class CategoryController{
    private prisma:PrismaClient;
    constructor(){
        this.prisma = new PrismaClient();
    }

    static async index(request:any, response:any, next:NextFunction){
        try {
            const category = await prisma.category.findMany({
                include:{
                    user:true
                }
            });
            return sendSuccess(response, "Category list",category,200);
        } catch (error) {
            logger.error(`An error occurred while getting list of category: ${error.message}`);
            return sendError(response, error); 
        }
    }

    static async store(request:any, response:any, next:NextFunction){
        try {
            const payload = request.body;
            const validator = storeCategoryValidation.parse(payload);
             await validateUserId(payload.user_id);
             const category = await prisma.category.create({
                data:payload
             });
             return sendSuccess(response, "Category created successfully",category, 201);            
        } catch (error) {
            logger.error(`An error occurred while changing user status: ${error.message}`);
            return sendError(response, error); 
        }
    }

    static async show(request:any, response:any, next:NextFunction){
        try {
            const id = parseInt(request.params.id);
            const categoryDetail = await prisma.category.findFirst({
                where:{id:id },
                include:{user:true}
            });
                return sendSuccess(response, "category details",categoryDetail,200);
        } catch (error) {
            logger.error(`An error occurred while getting category details: ${error.message}`);
            return sendError(response, error); 
        }
    }

    static async update(request:any, response:any, next:NextFunction){
        try {
            const id = parseInt(request.params.id);
            const payload = request.body;
            storeCategoryValidation.parse(payload);
            await validateUserId(payload.user_id);
            const category =await prisma.category.findFirst({where:{id:id}});
            if(!category){
                return sendError(response, "Category not found",404);
            }           
            await prisma.category.update({
                where:{id:id},
                data:payload
            });
            return sendSuccess(response, "Category updated successfully",[],200);
        } catch (error) {
            logger.error(`An error occurred while updating category: ${error.message}`);
            return sendError(response, error); 
        }
    }

    static async destroy(request:any, response:any, next:NextFunction){
        try {
           const id = parseInt(request.params.id);
           const category = await prisma.category.findFirst({
            where:{id:id}
           }); 
           if(!category){
            return sendError(response, "category not found", 404);
           }
           await prisma.category.delete({
            where:{id:id}
           });   
           return sendSuccess(response, "Category deleted successfully",[], 200);         
        } catch (error) {
            logger.error(`An error occurred while deleting category: ${error.message}`);
            return sendError(response, error); 
        }
    }

    static async changeStatus(request:any, response:any, next:NextFunction){
        try {
            var status= null;
            const id = parseInt(request.params.id);
            const category = await prisma.category.findFirst({
             where:{id:id}
            }); 
            if(!category){
             return sendError(response, "category not found", 404);
            }
            if(category.status == true){
                status= false;
            }else{
                status = true
            }  
            await prisma.category.update({
                where:{id:id},
                data:{status:status}
               }); 
               return sendSuccess(response, "category status has been changes", [], 200);   
        } catch (error) {
            logger.error(`An error occurred while changing category status: ${error.message}`);
            return sendError(response, error); 
        }
    }
}

export default CategoryController;