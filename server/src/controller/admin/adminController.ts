import { NextFunction, Request, Response } from "express";
import { AppError } from "../../common/errorMiddleware";
import Admin from "../../models/adminModel";
import bcrypt from "bcrypt";

export let loginAdmin = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let { adminEmail, adminPassword } = req.body
        if (!adminEmail || !adminPassword) {
            return next(new AppError("All fields are required", 400))
        }
        let admin = await Admin.findOne({ adminEmail }).select("+adminPassword")
        if (!admin) {
            return next(new AppError("Admin not found", 404))
        }
        let checkPass = bcrypt.compareSync(adminPassword, admin.adminPassword);
        if (!checkPass) {
            return next(new AppError("Invalid password", 401))
        }
        return res.status(200).json({
            status: true,
            message: "Admin logged in successfully",
            data: admin
        })
    } catch (error) {
        next(error)
    }
}

