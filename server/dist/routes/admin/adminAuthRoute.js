"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const adminController_1 = require("../../controller/admin/adminController");
let adminAuthRoute = express_1.default.Router();
adminAuthRoute.post("/login", adminController_1.loginAdmin);
exports.default = adminAuthRoute;
//# sourceMappingURL=adminAuthRoute.js.map