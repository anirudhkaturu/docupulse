import express, { type Response, type Request } from "express";
import dotenv from "dotenv";
import cors from "cors";

import { connectQueue } from "./config/rabbitmq.js"

import uploadsRouter from "./routes/uploads.router.js";

dotenv.config();

const app = express();
const PORT: string = (process.env.PORT || 3000) as string;

app.use(express.json());
app.use(cors());

app.use("/api/uploads", uploadsRouter);

app.get("/", (req: Request, res: Response) => {
  return res.json({
    message: "Hello"
  });
});

async function startServer() {
  try {
    // Initialize RabbitMQ first
    await connectQueue();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Core initialization failed:", error);
    process.exit(1);
  }
}

startServer();
