"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const subCategoryController_1 = require("../../controller/admin/subCategoryController");
const upload_1 = require("../../common/upload");
const subCategoryRoutes = express_1.default.Router();
subCategoryRoutes.post('/create', (0, upload_1.uploadSingle)('subCategoryImage', 'subCategory'), subCategoryController_1.subCategoryInsert);
subCategoryRoutes.put('/update/:id', (0, upload_1.uploadSingle)('subCategoryImage', 'subCategory'), subCategoryController_1.subCategoryUpdate);
subCategoryRoutes.delete('/delete/:id', subCategoryController_1.subCategoryDelete);
subCategoryRoutes.get('/view', subCategoryController_1.subCategoryList);
subCategoryRoutes.get('/single/:id', subCategoryController_1.singleSubCategory);
subCategoryRoutes.post('/status', subCategoryController_1.subCategoryStatus);
exports.default = subCategoryRoutes;
//# sourceMappingURL=subCategoryRoutes.js.map