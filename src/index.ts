import express, {Request, Response} from 'express';
const app = express();
const port = process.env.PORT || 7000;
const router = express.Router();
import logger from './utils/logger';
import AdminRouter from './routes/adminRoutes';


// use middleware
app.use(express.json());
// Log all incoming requests
app.use((req, res, next) => {
    logger.info(`${req.method} ${req.url}`);
    next();
});
// admin routes.
    app.use("/api/admin",AdminRouter);
// end

app.get("/", (request:Request, response:Response) =>{
    response.send("It's working very well!!!");
});

// Global error handler
app.use((err, req, res, next) => {
    logger.error(`Unhandled Error: ${err.message}`);
    res.status(500).json({ error: "Internal Server Error" });
});

app.listen(port, ()=>{
    console.log(`Server started on port is ${port}`);    
});