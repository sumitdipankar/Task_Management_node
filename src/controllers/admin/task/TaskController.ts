import { Request, Response, NextFunction} from "express";
import { sendError } from "../../../utils/errorHandler";
import { sendSuccess } from "../../../utils/successHandler";
import logger from "../../../utils/logger";
import prisma from "../../../config/database";
import { Prisma, PrismaClient } from "@prisma/client";

class TaskController{
    protected prisma:PrismaClient;
    constructor(){
        this.prisma = new PrismaClient();
    }

    static async index(request:any, response:any, next:NextFunction){
        try {
            return response.json("index")
        } catch (error) {
            logger.error(`An error occurred while getting list of category: ${error.message}`);
            return sendError(response, error); 
        }
    }
    
    static async store(request:any, response:any, next:NextFunction){
        try {
            return response.json("index")
        } catch (error) {
            logger.error(`An error occurred while getting list of category: ${error.message}`);
            return sendError(response, error); 
        }
    }

    
    static async show(request:any, response:any, next:NextFunction){
        try {
            return response.json("index")
        } catch (error) {
            logger.error(`An error occurred while getting list of category: ${error.message}`);
            return sendError(response, error); 
        }
    }

    
    static async update(request:any, response:any, next:NextFunction){
        try {
            return response.json("index")
        } catch (error) {
            logger.error(`An error occurred while getting list of category: ${error.message}`);
            return sendError(response, error); 
        }
    }

    
    static async destroy(request:any, response:any, next:NextFunction){
        try {
            return response.json("index")
        } catch (error) {
            logger.error(`An error occurred while getting list of category: ${error.message}`);
            return sendError(response, error); 
        }
    }

    
    static async changeStatus(request:any, response:any, next:NextFunction){
        try {
            return response.json("index")
        } catch (error) {
            logger.error(`An error occurred while getting list of category: ${error.message}`);
            return sendError(response, error); 
        }
    }
}

export default TaskController;