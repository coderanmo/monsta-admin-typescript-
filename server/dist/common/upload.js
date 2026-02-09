"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadFields = exports.uploadMultiple = exports.uploadSingle = void 0;
const multer_1 = __importDefault(require("../config/multer"));
const uploadSingle = (fieldName, folder = "") => {
    return (req, res, next) => {
        req.uploadFolder = folder;
        multer_1.default.single(fieldName)(req, res, next);
    };
};
exports.uploadSingle = uploadSingle;
const uploadMultiple = (fieldName, maxCount = 5, folder = "") => {
    return (req, res, next) => {
        req.uploadFolder = folder;
        multer_1.default.array(fieldName, maxCount)(req, res, next);
    };
};
exports.uploadMultiple = uploadMultiple;
const uploadFields = (fields, folder = "") => {
    return (req, res, next) => {
        req.uploadFolder = folder;
        multer_1.default.fields(fields)(req, res, next);
    };
};
exports.uploadFields = uploadFields;
//# sourceMappingURL=upload.js.map