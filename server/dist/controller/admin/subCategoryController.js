"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.subCategoryStatus = exports.singleSubCategory = exports.subCategoryList = exports.subCategoryDelete = exports.subCategoryUpdate = exports.subCategoryInsert = void 0;
const errorMiddleware_1 = require("../../common/errorMiddleware");
const slugify_1 = __importDefault(require("../../common/slugify"));
const subCategoryMode_1 = __importDefault(require("../../models/subCategoryMode"));
let subCategoryInsert = async (req, res, next) => {
    try {
        let insertObj = { ...req.body };
        if (!req.file) {
            return next(new errorMiddleware_1.AppError("Image is required", 400));
        }
        if (!insertObj.subCategoryName || !insertObj.subCategoryOrder || !insertObj.category) {
            return next(new errorMiddleware_1.AppError("All fields are required", 400));
        }
        if (req.file) {
            if (req.file.filename) {
                insertObj.subCategoryImage = req.file.filename;
            }
        }
        const slug = (0, slugify_1.default)(insertObj.subCategoryName);
        insertObj.subCategorySlug = slug;
        let subCategory = new subCategoryMode_1.default(insertObj);
        await subCategory.save();
        return res.status(200).json({
            status: true,
            message: "Sub Category inserted successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.subCategoryInsert = subCategoryInsert;
let subCategoryUpdate = async (req, res, next) => {
    try {
        let updateObj = { ...req.body };
        if (!req.file) {
            return next(new errorMiddleware_1.AppError("Image is required", 400));
        }
        if (!updateObj.subCategoryName || !updateObj.subCategoryOrder || !updateObj.category) {
            return next(new errorMiddleware_1.AppError("All fields are required", 400));
        }
        if (req.file) {
            if (req.file.filename) {
                updateObj.subCategoryImage = req.file.filename;
            }
        }
        const slug = (0, slugify_1.default)(updateObj.subCategoryName);
        updateObj.subCategorySlug = slug;
        await subCategoryMode_1.default.findByIdAndUpdate({ _id: req.params.id }, { $set: updateObj });
        return res.status(200).json({
            status: true,
            message: "Sub Category updated successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.subCategoryUpdate = subCategoryUpdate;
let subCategoryDelete = async (req, res, next) => {
    try {
        await subCategoryMode_1.default.findByIdAndDelete({ _id: req.params.id });
        return res.status(200).json({
            status: true,
            message: "Sub Category deleted successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.subCategoryDelete = subCategoryDelete;
let subCategoryList = async (req, res, next) => {
    try {
        let subCategory = await subCategoryMode_1.default.find();
        return res.status(200).json({
            status: true,
            message: "Sub Category list fetched successfully",
            data: subCategory
        });
    }
    catch (error) {
        next(error);
    }
};
exports.subCategoryList = subCategoryList;
let singleSubCategory = async (req, res, next) => {
    try {
        let subCategory = await subCategoryMode_1.default.findById({ _id: req.params.id });
        return res.status(200).json({
            status: true,
            message: "Sub Category detail fetched successfully",
            data: subCategory
        });
    }
    catch (error) {
        next(error);
    }
};
exports.singleSubCategory = singleSubCategory;
let subCategoryStatus = async (req, res, next) => {
    try {
        let { ids } = req.body;
        if (ids.length == 0) {
            return next(new errorMiddleware_1.AppError("Please select at least one sub category", 400));
        }
        await subCategoryMode_1.default.updateMany({ _id: { $in: ids } }, {
            $set: [
                {
                    "subCategoryStatus": {
                        $not: "$subCategoryStatus"
                    }
                }
            ]
        });
        return res.status(200).json({
            status: true,
            message: "Sub Category status updated successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.subCategoryStatus = subCategoryStatus;
//# sourceMappingURL=subCategoryController.js.map