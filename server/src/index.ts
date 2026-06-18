import express, { type Response, type Request } from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT: string = (process.env.PORT || 3000) as string;

app.get("/", (req: Request, res: Response) => {
  return res.json({
    message: "Hello"
  });
});

app.listen(PORT);
