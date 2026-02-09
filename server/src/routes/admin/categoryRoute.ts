import { Router } from "express";
import { categoryInsert } from "../../controller/admin/categoryController";
import { uploadSingle } from "../../common/upload";
import { categoryList } from "../../controller/admin/categoryController";
import { singleCategory } from "../../controller/admin/categoryController";
import { categoryUpdate } from "../../controller/admin/categoryController";
import { categoryDelete } from "../../controller/admin/categoryController";
import { categoryStatus } from "../../controller/admin/categoryController";
const categoryRoutes = Router();

categoryRoutes.post("/create", uploadSingle('categoryImage', 'category'), categoryInsert);
categoryRoutes.get("/view", categoryList);
categoryRoutes.get("/single/:id", singleCategory);
categoryRoutes.put("/update/:id", uploadSingle('categoryImage', 'category'), categoryUpdate);
categoryRoutes.delete("/delete/:id", categoryDelete);
categoryRoutes.put("/status", categoryStatus);
export default categoryRoutes;  