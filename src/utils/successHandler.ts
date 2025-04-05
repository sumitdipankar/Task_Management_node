import { Response } from 'express';
export function sendSuccess(response: Response, message: string , data: any = null, status:number, token:string=null): void {
    const responsePayload: {success: boolean;  message: string; data?: any, access_token?:string } = {success: true,  message };

        if (data) {
            responsePayload.data = data ?? null; 
        if(token){
            responsePayload.access_token = token;
        }

        response.status(status).json(responsePayload);
    }
}
