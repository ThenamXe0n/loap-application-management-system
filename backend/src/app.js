import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import logger from "./utils/logger.js";
import cookieParser from "cookie-parser";
import ApiEndPointRouter from "./routes/endpoints.routes.js"


const app = express();

app.use(helmet());
app.use(cors());

app.use(compression());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  }),
);

app.use((err, req, res, next) => {
  const status = err.statusCode || 500;

  res.status(status).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});


app.use("/api",ApiEndPointRouter)

app.get("/health", (req, res) => {
  res.json({ status: "OK", uptime: process.uptime() });
});

export default app;
