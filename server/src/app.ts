import express, { type Request, type Response } from "express";
import { globalErrorHandler } from "./common/middlewares/globalErrorHandler.js";

const app = express();

app.get("/", (req: Request, res: Response) => {
    res.send("Hello World!");
});

app.use(globalErrorHandler);

export default app;
