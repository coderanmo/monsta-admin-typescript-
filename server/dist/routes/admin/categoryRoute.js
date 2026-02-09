"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const categoryController_1 = require("../../controller/admin/categoryController");
const upload_1 = require("../../common/upload");
const categoryController_2 = require("../../controller/admin/categoryController");
const categoryController_3 = require("../../controller/admin/categoryController");
const categoryController_4 = require("../../controller/admin/categoryController");
const categoryController_5 = require("../../controller/admin/categoryController");
const categoryController_6 = require("../../controller/admin/categoryController");
const categoryRoutes = (0, express_1.Router)();
categoryRoutes.post("/create", (0, upload_1.uploadSingle)('categoryImage', 'category'), categoryController_1.categoryInsert);
categoryRoutes.get("/view", categoryController_2.categoryList);
categoryRoutes.get("/single/:id", categoryController_3.singleCategory);
categoryRoutes.put("/update/:id", (0, upload_1.uploadSingle)('categoryImage', 'category'), categoryController_4.categoryUpdate);
categoryRoutes.delete("/delete/:id", categoryController_5.categoryDelete);
categoryRoutes.put("/status", categoryController_6.categoryStatus);
exports.default = categoryRoutes;
//# sourceMappingURL=categoryRoute.js.map