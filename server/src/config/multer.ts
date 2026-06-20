import multer from "multer";
import crypto from "crypto";
import path from "path";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueFilename = crypto
      .createHash("sha256")
      .update(`${Date.now()}-${file.originalname}-${Math.random() * 1e9}`)
      .digest("hex");
    // can change the whole logic to crypto.randomUUID(), better for non-overlapping

    cb(null, uniqueFilename + path.extname(file.originalname));
  }
});

export const upload = multer({
  storage: storage
});
