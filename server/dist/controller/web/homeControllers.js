"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.homeSubSubCategoryView = exports.homeSubCategoryView = exports.homeCategoryView = exports.homeProductView = exports.homeMaterialView = exports.homeColorView = void 0;
const colorModel_1 = __importDefault(require("../../models/colorModel"));
const materialModel_1 = __importDefault(require("../../models/materialModel"));
const productMode_1 = __importDefault(require("../../models/productMode"));
const categoryModel_1 = __importDefault(require("../../models/categoryModel"));
const subSubCategory_1 = __importDefault(require("../../models/subSubCategory"));
const subCategoryMode_1 = __importDefault(require("../../models/subCategoryMode"));
let homeColorView = async (req, res, next) => {
    try {
        let getcolor = await colorModel_1.default.find({ colorStatus: true });
        if (getcolor) {
            return res.status(200).json({
                status: true,
                message: "Color view successfully",
                data: getcolor
            });
        }
    }
    catch (error) {
        next(error);
    }
};
exports.homeColorView = homeColorView;
let homeMaterialView = async (req, res, next) => {
    try {
        let getmaterial = await materialModel_1.default.find({ materialStatus: true });
        if (getmaterial) {
            return res.status(200).json({
                status: true,
                message: "Material view successfully",
                data: getmaterial
            });
        }
    }
    catch (error) {
        next(error);
    }
};
exports.homeMaterialView = homeMaterialView;
let homeCategoryView = async (req, res, next) => {
    try {
        let getcategory = await categoryModel_1.default.find({ categoryStatus: true });
        if (getcategory) {
            return res.status(200).json({
                status: true,
                message: "Category view successfully",
                data: getcategory
            });
        }
    }
    catch (error) {
        next(error);
    }
};
exports.homeCategoryView = homeCategoryView;
let homeSubCategoryView = async (req, res, next) => {
    try {
        let getsubcategory = await subCategoryMode_1.default.find({ subCategoryStatus: true });
        if (getsubcategory) {
            return res.status(200).json({
                status: true,
                message: "SubCategory view successfully",
                data: getsubcategory
            });
        }
    }
    catch (error) {
        next(error);
    }
};
exports.homeSubCategoryView = homeSubCategoryView;
let homeSubSubCategoryView = async (req, res, next) => {
    try {
        let getsubcategory = await subSubCategory_1.default.find({ subSubCategoryStatus: true });
        if (getsubcategory) {
            return res.status(200).json({
                status: true,
                message: "SubCategory view successfully",
                data: getsubcategory
            });
        }
    }
    catch (error) {
        next(error);
    }
};
exports.homeSubSubCategoryView = homeSubSubCategoryView;
let homeProductView = async (req, res, next) => {
    try {
        let getproduct = await productMode_1.default.find({ productStatus: true });
        if (getproduct) {
            return res.status(200).json({
                status: true,
                message: "Product view successfully",
                data: getproduct
            });
        }
    }
    catch (error) {
        next(error);
    }
};
exports.homeProductView = homeProductView;
//# sourceMappingURL=homeControllers.js.map