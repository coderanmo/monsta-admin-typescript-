"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const colorRoutes_1 = __importDefault(require("./colorRoutes"));
const materialRoutes_1 = __importDefault(require("./materialRoutes"));
const categoryRoute_1 = __importDefault(require("./categoryRoute"));
const productRoute_1 = __importDefault(require("./productRoute"));
const adminAuthRoute_1 = __importDefault(require("./adminAuthRoute"));
let adminRoutes = express_1.default.Router();
adminRoutes.use("/color", colorRoutes_1.default);
adminRoutes.use("/category", categoryRoute_1.default);
adminRoutes.use("/material", materialRoutes_1.default);
adminRoutes.use("/product", productRoute_1.default);
adminRoutes.use("/admin-auth", adminAuthRoute_1.default);
exports.default = adminRoutes;
//# sourceMappingURL=adminRoutes.js.map