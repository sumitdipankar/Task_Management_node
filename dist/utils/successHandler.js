"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendSuccess = sendSuccess;
function sendSuccess(response, message, data = null, status, token = null) {
    const responsePayload = { success: true, message };
    if (data) {
        responsePayload.data = data ?? null;
        if (token) {
            responsePayload.access_token = token;
        }
        response.status(status).json(responsePayload);
    }
}
