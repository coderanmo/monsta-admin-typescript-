"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const colorController_1 = require("../../controller/admin/colorController");
let colorRoutes = express_1.default.Router();
colorRoutes.post("/create", colorController_1.colorInsert);
colorRoutes.get("/view", colorController_1.colorView);
colorRoutes.get("/single-color/:id", colorController_1.getSingleColor);
colorRoutes.put("/update/:id", colorController_1.colorUpdate);
colorRoutes.delete("/delete/:id", colorController_1.colorDelete);
colorRoutes.put("/color-status/:id", colorController_1.colorStatus);
exports.default = colorRoutes;
//# sourceMappingURL=colorRoutes.js.map