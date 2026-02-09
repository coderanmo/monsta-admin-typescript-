import express from "express";
import { singleSubCategory, subCategoryDelete, subCategoryInsert, subCategoryList, subCategoryStatus, subCategoryUpdate } from "../../controller/admin/subCategoryController";
import { uploadSingle } from "../../common/upload";
const subCategoryRoutes = express.Router();

subCategoryRoutes.post('/create', uploadSingle('subCategoryImage', 'subCategory'), subCategoryInsert)
subCategoryRoutes.put('/update/:id', uploadSingle('subCategoryImage', 'subCategory'), subCategoryUpdate)
subCategoryRoutes.delete('/delete/:id', subCategoryDelete)
subCategoryRoutes.get('/view', subCategoryList)
subCategoryRoutes.get('/single/:id', singleSubCategory)
subCategoryRoutes.post('/status', subCategoryStatus)

export default subCategoryRoutes;       