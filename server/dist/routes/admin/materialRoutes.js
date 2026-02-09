"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const materialController_1 = require("../../controller/admin/materialController");
let materialRoutes = express_1.default.Router();
materialRoutes.post("/create", materialController_1.materialInsert);
materialRoutes.get("/view", materialController_1.materialView);
materialRoutes.get("/single-material/:id", materialController_1.getSingleMaterial);
materialRoutes.put("/update/:id", materialController_1.materialUpdate);
materialRoutes.delete("/delete/:id", materialController_1.materialDelete);
materialRoutes.put("/material-status/:id", materialController_1.materialStatus);
exports.default = materialRoutes;
//# sourceMappingURL=materialRoutes.js.map