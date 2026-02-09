import multer, { FileFilterCallback } from "multer";
import path from "path";
import { Request } from "express";
import { AppError } from "../common/errorMiddleware";
import fs from "fs";

declare global {
    namespace Express {
        interface Request {
            uploadFolder?: string;
        }
    }
}

const uploadBaseDir = path.join(__dirname, "../../upload");
if (!fs.existsSync(uploadBaseDir)) {
    fs.mkdirSync(uploadBaseDir, { recursive: true });
}

/* Storage */
const storage = multer.diskStorage({
    destination: (req: Request, file: Express.Multer.File, cb) => {
        const subFolder = req.uploadFolder || "";
        const finalPath = path.join(uploadBaseDir, subFolder);

        if (!fs.existsSync(finalPath)) {
            fs.mkdirSync(finalPath, { recursive: true });
        }
        cb(null, finalPath);
    },
    filename: (req: Request, file: Express.Multer.File, cb) => {
        const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, uniqueName + path.extname(file.originalname));
    },
});

/* File Filter */
const fileFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback): void => {
    if (file.mimetype.startsWith("image/")) {
        cb(null, true);
    } else {
        cb(new AppError("Only images allowed", 400));
    }
};

/* Multer Instance */
const upload = multer({ storage, limits: { fileSize: 2 * 1024 * 1024, }, fileFilter, });

export default upload;
