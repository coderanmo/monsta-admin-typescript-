"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.subSubCategoryStatus = exports.singleSubSubCategory = exports.subSubCategoryList = exports.subSubCategoryDelete = exports.subSubCategoryUpdate = exports.subSubCategoryInsert = void 0;
const errorMiddleware_1 = require("../../common/errorMiddleware");
const slugify_1 = __importDefault(require("../../common/slugify"));
const subSubCategory_1 = __importDefault(require("../../models/subSubCategory"));
let subSubCategoryInsert = async (req, res, next) => {
    try {
        let insertObj = { ...req.body };
        if (!req.file) {
            return next(new errorMiddleware_1.AppError("Image is required", 400));
        }
        if (!insertObj.subSubCategoryName || !insertObj.subSubCategoryOrder || !insertObj.subCategory || !insertObj.category) {
            return next(new errorMiddleware_1.AppError("All fields are required", 400));
        }
        if (req.file) {
            if (req.file.filename) {
                insertObj.subSubCategoryImage = req.file.filename;
            }
        }
        const slug = (0, slugify_1.default)(insertObj.subSubCategoryName);
        insertObj.subSubCategorySlug = slug;
        let subSubCategory = new subSubCategory_1.default(insertObj);
        await subSubCategory.save();
        return res.status(200).json({
            status: true,
            message: "Sub Sub Category inserted successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.subSubCategoryInsert = subSubCategoryInsert;
let subSubCategoryUpdate = async (req, res, next) => {
    try {
        let updateObj = { ...req.body };
        if (!req.file) {
            return next(new errorMiddleware_1.AppError("Image is required", 400));
        }
        if (!updateObj.subSubCategoryName || !updateObj.subSubCategoryOrder || !updateObj.subCategory || !updateObj.category || !updateObj.subSubCategory) {
            return next(new errorMiddleware_1.AppError("All fields are required", 400));
        }
        if (req.file) {
            if (req.file.filename) {
                updateObj.subSubCategoryImage = req.file.filename;
            }
        }
        const slug = (0, slugify_1.default)(updateObj.subSubCategoryName);
        updateObj.subSubCategorySlug = slug;
        await subSubCategory_1.default.findByIdAndUpdate({ _id: req.params.id }, { $set: updateObj });
        return res.status(200).json({
            status: true,
            message: "Sub Sub Category updated successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.subSubCategoryUpdate = subSubCategoryUpdate;
let subSubCategoryDelete = async (req, res, next) => {
    try {
        await subSubCategory_1.default.findByIdAndDelete({ _id: req.params.id });
        return res.status(200).json({
            status: true,
            message: "Sub Sub Category deleted successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.subSubCategoryDelete = subSubCategoryDelete;
let subSubCategoryList = async (req, res, next) => {
    try {
        let subSubCategory = await subSubCategory_1.default.find();
        return res.status(200).json({
            status: true,
            message: "Sub Sub Category list fetched successfully",
            data: subSubCategory
        });
    }
    catch (error) {
        next(error);
    }
};
exports.subSubCategoryList = subSubCategoryList;
let singleSubSubCategory = async (req, res, next) => {
    try {
        let subSubCategory = await subSubCategory_1.default.findById({ _id: req.params.id });
        return res.status(200).json({
            status: true,
            message: "Sub Sub Category detail fetched successfully",
            data: subSubCategory
        });
    }
    catch (error) {
        next(error);
    }
};
exports.singleSubSubCategory = singleSubSubCategory;
let subSubCategoryStatus = async (req, res, next) => {
    try {
        let { ids } = req.body;
        if (ids.length == 0) {
            return next(new errorMiddleware_1.AppError("Please select at least one sub sub category", 400));
        }
        await subSubCategory_1.default.updateMany({ _id: { $in: ids } }, {
            $set: [
                {
                    "subSubCategoryStatus": {
                        $not: "$subSubCategoryStatus"
                    }
                }
            ]
        });
        return res.status(200).json({
            status: true,
            message: "Sub Sub Category status updated successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.subSubCategoryStatus = subSubCategoryStatus;
//# sourceMappingURL=subSubSubCategory.js.map