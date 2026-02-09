import { Request, Response, NextFunction } from "express";
import Color from "../../models/colorModel";
import Material from "../../models/materialModel";
import Product from "../../models/productMode";
import Category from "../../models/categoryModel";
import SubSubCategory from "../../models/subSubCategory";
import SubCategory from "../../models/subCategoryMode";

let homeColorView = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let getcolor = await Color.find({ colorStatus: true })
        if (getcolor) {
            return res.status(200).json({
                status: true,
                message: "Color view successfully",
                data: getcolor
            })
        }

    } catch (error) {
        next(error)
    }
}

let homeMaterialView = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let getmaterial = await Material.find({ materialStatus: true })
        if (getmaterial) {
            return res.status(200).json({
                status: true,
                message: "Material view successfully",
                data: getmaterial
            })
        }
    } catch (error) {
        next(error)
    }
}


let homeCategoryView = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let getcategory = await Category.find({ categoryStatus: true })
        if (getcategory) {
            return res.status(200).json({
                status: true,
                message: "Category view successfully",
                data: getcategory
            })
        }
    } catch (error) {
        next(error)
    }
}
let homeSubCategoryView = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let getsubcategory = await SubCategory.find({ subCategoryStatus: true })
        if (getsubcategory) {
            return res.status(200).json({
                status: true,
                message: "SubCategory view successfully",
                data: getsubcategory
            })
        }
    } catch (error) {
        next(error)
    }
}
let homeSubSubCategoryView = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let getsubcategory = await SubSubCategory.find({ subSubCategoryStatus: true })
        if (getsubcategory) {
            return res.status(200).json({
                status: true,
                message: "SubCategory view successfully",
                data: getsubcategory
            })
        }
    } catch (error) {
        next(error)
    }
}
let homeProductView = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let getproduct = await Product.find({ productStatus: true })
        if (getproduct) {
            return res.status(200).json({
                status: true,
                message: "Product view successfully",
                data: getproduct
            })
        }
    } catch (error) {
        next(error)
    }
}
export { homeColorView, homeMaterialView, homeProductView, homeCategoryView, homeSubCategoryView, homeSubSubCategoryView }