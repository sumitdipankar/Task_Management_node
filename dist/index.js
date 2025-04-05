"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
const port = process.env.PORT || 7000;
const router = express_1.default.Router();
const logger_1 = __importDefault(require("./utils/logger"));
const adminRoutes_1 = __importDefault(require("./routes/adminRoutes"));
// use middleware
app.use(express_1.default.json());
// Log all incoming requests
app.use((req, res, next) => {
    logger_1.default.info(`${req.method} ${req.url}`);
    next();
});
// admin routes.
app.use("/api/admin", adminRoutes_1.default);
// end
app.get("/", (request, response) => {
    response.send("It's working Fine");
});
// Global error handler
app.use((err, req, res, next) => {
    logger_1.default.error(`Unhandled Error: ${err.message}`);
    res.status(500).json({ error: "Internal Server Error" });
});
app.listen(port, () => {
    console.log(`Server started on port is ${port}`);
});
