import express from "express";
import { homeColorView, homeMaterialView, homeProductView, homeCategoryView, homeSubCategoryView, homeSubSubCategoryView } from "../../controller/web/homeControllers";
const homeRoutes = express.Router();


homeRoutes.get("/color-view", homeColorView);
homeRoutes.get("/material-  view", homeMaterialView);
homeRoutes.get("/category-view", homeCategoryView);
homeRoutes.get("/subCategory-view", homeSubCategoryView);
homeRoutes.get("/subSubCategory-view", homeSubSubCategoryView);
homeRoutes.get("/product-view", homeProductView);

export default homeRoutes;      