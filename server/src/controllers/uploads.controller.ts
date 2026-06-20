import type { Request, Response } from "express";
import { getChannel } from "../config/rabbitmq.js"
import dotenv from "dotenv";

dotenv.config();

export async function uploadFile(req: Request, res: Response) {
  const files = req.files;

  if (!files) {
    return res.status(400).json({
      message: "no file was uploaded"
    });
  }
  
  // const channel = getChannel();
  // const queueName: string = process.env.RABBITMQ_QUEUE as string;
  
  return res.json({
    message: "file uploaded"
  });
}

