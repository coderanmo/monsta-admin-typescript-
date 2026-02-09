import { errorMiddleware, AppError } from "./common/errorMiddleware";
import Admin from "./models/adminModel";
import adminRoutes from "./routes/admin/adminRoutes";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/upload", express.static(path.join(__dirname, "../upload")));

// Request Logger Middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
    next();
});


// Admin routes - MUST have leading slash
app.use("/admin", adminRoutes);


// 404 handler - MUST be after routes
app.use((req, res, next) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Error middleware - MUST be last
app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;
const DBNAME = process.env.DBNAME as string;
mongoose.connect(DBNAME)
    .then(async () => {
        console.log("Connected to MongoDB");

        let checkAdmin = await Admin.find({ adminEmail: process.env.ADMINEMAIL as string })
        if (checkAdmin.length == 0) {
            Admin.create({
                adminEmail: process.env.ADMINEMAIL as string,
                adminPassword: process.env.ADMINPASS as string,
                adminName: process.env.ADMINNAME as string,
                isEmailVerified: true,
                adminStatus: true
            })
        }

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Failed to connect to MongoDB:", error);
    }); 