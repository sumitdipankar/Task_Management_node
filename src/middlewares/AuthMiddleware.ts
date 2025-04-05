import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

class AuthMiddleware{
    protected jwtSecret:string
    constructor(jwtSecret: string){
        this.jwtSecret = jwtSecret;
    }

     authenticate(request: any, response: any, next: NextFunction) {
        const authHeader = request.headers.authorization;
        if (!authHeader) {
            return response.status(401).json({
                success: false,
                status: 401,
                message: "Unauthorized",
            });
        }
        const token = authHeader.split(" ")[1];

        jwt.verify(token, this.jwtSecret, (error:any, userData:any) => {
            if (error) {
                return response.status(401).json({
                    success: false,
                    status: 401,
                    message: "Unauthorized",
                });
            }
            request.userData = userData;
            next(); 
        });
    }
}

export default AuthMiddleware;