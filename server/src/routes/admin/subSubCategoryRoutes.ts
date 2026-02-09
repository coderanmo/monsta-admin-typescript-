import express from "express";
import { singleSubSubCategory, subSubCategoryDelete, subSubCategoryInsert, subSubCategoryList, subSubCategoryStatus, subSubCategoryUpdate } from "../../controller/admin/subSubSubCategory";
import { uploadSingle } from "../../common/upload";
const subSubCategoryRoutes = express.Router();

subSubCategoryRoutes.post('/create', uploadSingle('subSubCategoryImage', 'subsubcategory'), subSubCategoryInsert)
subSubCategoryRoutes.put('/update/:id', uploadSingle('subSubCategoryImage', 'subsubcategory'), subSubCategoryUpdate)
subSubCategoryRoutes.delete('/delete/:id', subSubCategoryDelete)
subSubCategoryRoutes.get('/view', subSubCategoryList)
subSubCategoryRoutes.get('/single/:id', singleSubSubCategory)
subSubCategoryRoutes.post('/status', subSubCategoryStatus)

export default subSubCategoryRoutes;        