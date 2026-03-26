import express, { Application, Request, Response } from "express";
import { indexRouter } from "./app/routes";
import cookieParser from "cookie-parser";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./app/lib/auth";
import path from "path";
import { envVars } from "./app/config/env";
import cors from "cors"
const app: Application = express();
app.set("view engine", "ejs");
app.set("view", path.resolve(process.cwd(), `src/app/templates`));
app.use(cors({
    origin : [envVars.FRONTEND_URL, envVars.BETTER_AUTH_URL, "http://localhost:3000", "http://localhost:5000"],
    credentials : true,
    methods : ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders : ["Content-Type", "Authorization"]
}))
// Enable URL-encoded form data parsing
app.use("/api/auth", toNodeHandler(auth));
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(express.json());
app.use(cookieParser());
// Basic route
app.use("/api/v1", indexRouter);
app.get("/", (req: Request, res: Response) => {
  res.send("Hello, TypeScript + Express!");
});
export default app;
