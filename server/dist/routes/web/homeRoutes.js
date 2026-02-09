"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const homeControllers_1 = require("../../controller/web/homeControllers");
const homeRoutes = express_1.default.Router();
homeRoutes.get("/color-view", homeControllers_1.homeColorView);
homeRoutes.get("/material-  view", homeControllers_1.homeMaterialView);
homeRoutes.get("/category-view", homeControllers_1.homeCategoryView);
homeRoutes.get("/subCategory-view", homeControllers_1.homeSubCategoryView);
homeRoutes.get("/subSubCategory-view", homeControllers_1.homeSubSubCategoryView);
homeRoutes.get("/product-view", homeControllers_1.homeProductView);
exports.default = homeRoutes;
//# sourceMappingURL=homeRoutes.js.map