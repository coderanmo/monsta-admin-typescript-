"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const subSubSubCategory_1 = require("../../controller/admin/subSubSubCategory");
const upload_1 = require("../../common/upload");
const subSubCategoryRoutes = express_1.default.Router();
subSubCategoryRoutes.post('/create', (0, upload_1.uploadSingle)('subSubCategoryImage', 'subsubcategory'), subSubSubCategory_1.subSubCategoryInsert);
subSubCategoryRoutes.put('/update/:id', (0, upload_1.uploadSingle)('subSubCategoryImage', 'subsubcategory'), subSubSubCategory_1.subSubCategoryUpdate);
subSubCategoryRoutes.delete('/delete/:id', subSubSubCategory_1.subSubCategoryDelete);
subSubCategoryRoutes.get('/view', subSubSubCategory_1.subSubCategoryList);
subSubCategoryRoutes.get('/single/:id', subSubSubCategory_1.singleSubSubCategory);
subSubCategoryRoutes.post('/status', subSubSubCategory_1.subSubCategoryStatus);
exports.default = subSubCategoryRoutes;
//# sourceMappingURL=subSubCategoryRoutes.js.map