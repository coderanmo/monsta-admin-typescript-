"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const errorMiddleware_1 = require("../common/errorMiddleware");
const fs_1 = __importDefault(require("fs"));
const uploadBaseDir = path_1.default.join(__dirname, "../../upload");
if (!fs_1.default.existsSync(uploadBaseDir)) {
    fs_1.default.mkdirSync(uploadBaseDir, { recursive: true });
}
/* Storage */
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        const subFolder = req.uploadFolder || "";
        const finalPath = path_1.default.join(uploadBaseDir, subFolder);
        if (!fs_1.default.existsSync(finalPath)) {
            fs_1.default.mkdirSync(finalPath, { recursive: true });
        }
        cb(null, finalPath);
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, uniqueName + path_1.default.extname(file.originalname));
    },
});
/* File Filter */
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
        cb(null, true);
    }
    else {
        cb(new errorMiddleware_1.AppError("Only images allowed", 400));
    }
};
/* Multer Instance */
const upload = (0, multer_1.default)({ storage, limits: { fileSize: 2 * 1024 * 1024, }, fileFilter, });
exports.default = upload;
//# sourceMappingURL=multer.js.map