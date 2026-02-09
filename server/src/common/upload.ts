import { Request, Response, NextFunction } from "express";
import upload from "../config/multer";

export const uploadSingle = (fieldName: string, folder: string = "") => {
    return (req: Request, res: Response, next: NextFunction) => {
        req.uploadFolder = folder;
        upload.single(fieldName)(req, res, next);
    };
};

export const uploadMultiple = (fieldName: string, maxCount: number = 5, folder: string = "") => {
    return (req: Request, res: Response, next: NextFunction) => {
        req.uploadFolder = folder;
        upload.array(fieldName, maxCount)(req, res, next);
    };
};

export const uploadFields = (fields: { name: string, maxCount: number }[], folder: string = "") => {
    return (req: Request, res: Response, next: NextFunction) => {
        req.uploadFolder = folder;
        upload.fields(fields)(req, res, next);
    };
};
