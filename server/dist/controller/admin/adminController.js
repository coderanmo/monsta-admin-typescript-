"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginAdmin = void 0;
const errorMiddleware_1 = require("../../common/errorMiddleware");
const adminModel_1 = __importDefault(require("../../models/adminModel"));
const bcrypt_1 = __importDefault(require("bcrypt"));
let loginAdmin = async (req, res, next) => {
    try {
        console.log(req.body);
        let { adminEmail, adminPassword } = req.body;
        if (!adminEmail || !adminPassword) {
            return next(new errorMiddleware_1.AppError("All fields are required", 400));
        }
        let admin = await adminModel_1.default.findOne({ adminEmail });
        if (!admin) {
            return next(new errorMiddleware_1.AppError("Admin not found", 404));
        }
        let checkPass = bcrypt_1.default.compareSync(adminPassword, admin.adminPassword);
        if (!checkPass) {
            return next(new errorMiddleware_1.AppError("Invalid password", 401));
        }
        return res.status(200).json({
            status: true,
            message: "Admin logged in successfully",
            data: admin
        });
    }
    catch (error) {
        next(error);
    }
};
exports.loginAdmin = loginAdmin;
//# sourceMappingURL=adminController.js.map