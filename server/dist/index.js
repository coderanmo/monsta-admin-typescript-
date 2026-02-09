"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const adminRoutes_1 = __importDefault(require("./routes/admin/adminRoutes"));
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use("/upload", express_1.default.static(path_1.default.join(__dirname, "../upload")));
const errorMiddleware_1 = require("./common/errorMiddleware");
const adminModel_1 = __importDefault(require("./models/adminModel"));
// Admin routes - MUST have leading slash
app.use("/admin", adminRoutes_1.default);
// 404 handler - MUST be after routes
app.use((req, res, next) => {
    next(new errorMiddleware_1.AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});
// Error middleware - MUST be last
app.use(errorMiddleware_1.errorMiddleware);
const PORT = process.env.PORT || 3000;
const DBNAME = process.env.DBNAME;
mongoose_1.default.connect(DBNAME)
    .then(async () => {
    console.log("Connected to MongoDB");
    let checkAdmin = await adminModel_1.default.find({ adminEmail: process.env.ADMINEMAIL });
    if (checkAdmin.length == 0) {
        adminModel_1.default.create({
            adminEmail: process.env.ADMINEMAIL,
            adminPassword: process.env.ADMINPASS,
            adminName: process.env.ADMINNAME,
            isEmailVerified: true,
            adminStatus: true
        });
    }
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
})
    .catch((error) => {
    console.error("Failed to connect to MongoDB:", error);
});
//# sourceMappingURL=index.js.map