
import express, { Application, NextFunction, Request, Response } from "express";
import cors from "cors";
import router from "./routes/index.js";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";

const app:Application = express() // full express typeScript is Application
app.use(cors()) //middelware
app.use(express.json())
app.use(express.urlencoded({extended:true})) // url encoded middleware



app.use ("/api/v1", router) //come from routes/index.ts

app.get('/', (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Express TypeScript API is running',
  });
});


app.use(globalErrorHandler) // come from middlewares/globalErrorHandler.ts

export default app;