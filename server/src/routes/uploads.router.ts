import { Router } from "express";
import {
  uploadFile
} from "../controllers/uploads.controller.js"
import { upload } from "../config/multer.js";

const router = Router();

router.post("/", upload.array("file"), uploadFile);

export default router;
