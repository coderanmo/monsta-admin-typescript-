import { Request, Response, NextFunction } from "express";

export class AppError extends Error {
    statusCode: number;
    status: string;
    isOperational: boolean;

    constructor(message: string, statusCode: number) {
        super(message);
        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}

interface MongooseCastError extends Error {
    path: string;
    value: unknown;
}

interface MongooseDuplicateError extends Error {
    code: number;
    keyValue?: Record<string, unknown>;
    errmsg: string;
}

interface MongooseValidationError extends Error {
    errors: Record<string, { message: string }>;
}

const handleCastErrorDB = (err: MongooseCastError): AppError => {
    const message = `Invalid ${err.path}: ${err.value}.`;
    return new AppError(message, 400);
};

const handleDuplicateFieldsDB = (err: MongooseDuplicateError): AppError => {
    // Extract field name and value from keyValue object
    if (err.keyValue) {
        const field = Object.keys(err.keyValue)[0];
        const value = err.keyValue[field];
        const message = `Duplicate value for field '${field}': ${value}. This value already exists.`;
        return new AppError(message, 400);
    }

    // Fallback to parsing errmsg if keyValue is not available
    const value = err.errmsg.match(/(["'])(\\?.)*?\1/)?.[0] || "unknown";
    const message = `Duplicate field value: ${value}. Please use another value!`;
    return new AppError(message, 400);
};

const handleValidationErrorDB = (err: MongooseValidationError): AppError => {
    const errors = Object.values(err.errors).map((el) => el.message);
    const message = `Invalid input data. ${errors.join(". ")}`;
    return new AppError(message, 400);
};

const handleJWTError = (): AppError =>
    new AppError("Invalid token. Please log in again!", 401);

const handleJWTExpiredError = (): AppError =>
    new AppError("Your token has expired! Please log in again.", 401);

export const errorMiddleware = (
    err: Error | AppError,
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const statusCode = (err as AppError).statusCode || 500;
    const status = (err as AppError).status || "error";

    // Development Error Response
    if (process.env.NODE_ENV === "development") {
        res.status(statusCode).json({
            status: status,
            error: err,
            message: err.message,
            stack: err.stack,
        });
    } else {
        let error: AppError | Error = err;

        if (err.name === "CastError") {
            error = handleCastErrorDB(err as MongooseCastError);
        } else if ((err as MongooseDuplicateError & { code?: number }).code === 11000) {
            error = handleDuplicateFieldsDB(err as MongooseDuplicateError);
        } else if (err.name === "ValidationError") {
            error = handleValidationErrorDB(err as MongooseValidationError);
        } else if (err.name === "JsonWebTokenError") {
            error = handleJWTError();
        } else if (err.name === "TokenExpiredError") {
            error = handleJWTExpiredError();
        }

        if ((error as AppError).isOperational) {
            res.status((error as AppError).statusCode).json({
                status: false,
                message: error.message,
            });
        } else {
            console.error("ERROR ", error);
            res.status(500).json({
                status: false,
                message: "Something went very wrong!",
            });
        }
    }
};
