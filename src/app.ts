import express, { Request, Response } from "express";
import { globalErrorHandler } from "./common/middleware/globalErrorHandler";
import cookieParser from "cookie-parser";
import customerRouter from "./customer/customerRouter";

const app = express();
app.use(cookieParser());
app.use(express.json());

//
app.use("/customer", customerRouter);
//

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Hello from order service service!" });
});

app.use(globalErrorHandler);

export default app;
