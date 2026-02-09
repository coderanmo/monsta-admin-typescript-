"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMiddleware = exports.AppError = void 0;
class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.AppError = AppError;
const handleCastErrorDB = (err) => {
    const message = `Invalid ${err.path}: ${err.value}.`;
    return new AppError(message, 400);
};
const handleDuplicateFieldsDB = (err) => {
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
const handleValidationErrorDB = (err) => {
    const errors = Object.values(err.errors).map((el) => el.message);
    const message = `Invalid input data. ${errors.join(". ")}`;
    return new AppError(message, 400);
};
const handleJWTError = () => new AppError("Invalid token. Please log in again!", 401);
const handleJWTExpiredError = () => new AppError("Your token has expired! Please log in again.", 401);
const errorMiddleware = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const status = err.status || "error";
    // Development Error Response
    if (process.env.NODE_ENV === "development") {
        res.status(statusCode).json({
            status: status,
            error: err,
            message: err.message,
            stack: err.stack,
        });
    }
    else {
        let error = err;
        if (err.name === "CastError") {
            error = handleCastErrorDB(err);
        }
        else if (err.code === 11000) {
            error = handleDuplicateFieldsDB(err);
        }
        else if (err.name === "ValidationError") {
            error = handleValidationErrorDB(err);
        }
        else if (err.name === "JsonWebTokenError") {
            error = handleJWTError();
        }
        else if (err.name === "TokenExpiredError") {
            error = handleJWTExpiredError();
        }
        if (error.isOperational) {
            res.status(error.statusCode).json({
                status: false,
                message: error.message,
            });
        }
        else {
            console.error("ERROR ", error);
            res.status(500).json({
                status: false,
                message: "Something went very wrong!",
            });
        }
    }
};
exports.errorMiddleware = errorMiddleware;
//# sourceMappingURL=errorMiddleware.js.map