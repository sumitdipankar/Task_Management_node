import { ZodError } from "zod";
import { Response } from "express";

/**
 * Handles different types of errors and sends an appropriate response.
 * @param response Express response object
 * @param error The error object
 */
export function sendError(response: any, error: any, status:Number=500):void {
    if (typeof error === "string") {
        return response.status(status).json({
            status:status,
            success: false,
            message: error, 
        });
    }
    if (error instanceof ZodError) {
        const formattedErrors = Object.entries(error.flatten().fieldErrors).reduce((acc, [field, messages]) => {
            acc[field] = messages.length > 0 ? messages[0] : "Validation error"; // Ensuring custom message is taken
            return acc;
        }, {});

        return response.status(400).json({
            success: false,
            error: "Validation failed",
            errors: formattedErrors,
        });
    }

    const errorMessage = error.message || "Internal server error";
    return response.status(500).json({ error: errorMessage });
}
