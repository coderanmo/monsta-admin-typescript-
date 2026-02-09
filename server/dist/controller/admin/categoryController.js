"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryStatus = exports.singleCategory = exports.categoryList = exports.categoryDelete = exports.categoryUpdate = exports.categoryInsert = void 0;
const categoryModel_1 = __importDefault(require("../../models/categoryModel"));
const errorMiddleware_1 = require("../../common/errorMiddleware");
const slugify_1 = __importDefault(require("../../common/slugify"));
let categoryInsert = async (req, res, next) => {
    try {
        let insertObj = { ...req.body };
        if (!req.file) {
            return next(new errorMiddleware_1.AppError("Image is required", 400));
        }
        if (!insertObj.categoryName || !insertObj.categoryOrder) {
            return next(new errorMiddleware_1.AppError("All fields are required", 400));
        }
        if (req.file) {
            if (req.file.filename) {
                insertObj.categoryImage = req.file.filename;
            }
        }
        const slug = (0, slugify_1.default)(insertObj.categoryName);
        insertObj.categorySlug = slug;
        let category = new categoryModel_1.default(insertObj);
        await category.save();
        return res.status(200).json({
            status: true,
            message: "Category inserted successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.categoryInsert = categoryInsert;
let categoryUpdate = async (req, res, next) => {
    try {
        let updateObj = { ...req.body };
        if (!req.file) {
            return next(new errorMiddleware_1.AppError("Image is required", 400));
        }
        if (!updateObj.categoryName || !updateObj.categoryOrder) {
            return next(new errorMiddleware_1.AppError("All fields are required", 400));
        }
        if (req.file) {
            if (req.file.filename) {
                updateObj.categoryImage = req.file.filename;
            }
        }
        const slug = (0, slugify_1.default)(updateObj.categoryName);
        updateObj.categorySlug = slug;
        await categoryModel_1.default.findByIdAndUpdate({ _id: req.params.id }, { $set: updateObj });
        return res.status(200).json({
            status: true,
            message: "Category updated successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.categoryUpdate = categoryUpdate;
let categoryDelete = async (req, res, next) => {
    try {
        await categoryModel_1.default.findByIdAndDelete({ _id: req.params.id });
        return res.status(200).json({
            status: true,
            message: "Category deleted successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.categoryDelete = categoryDelete;
let categoryList = async (req, res, next) => {
    try {
        let category = await categoryModel_1.default.find();
        return res.status(200).json({
            status: true,
            message: "Category list fetched successfully",
            data: category
        });
    }
    catch (error) {
        next(error);
    }
};
exports.categoryList = categoryList;
let singleCategory = async (req, res, next) => {
    try {
        let category = await categoryModel_1.default.findById({ _id: req.params.id });
        return res.status(200).json({
            status: true,
            message: "Category detail fetched successfully",
            data: category
        });
    }
    catch (error) {
        next(error);
    }
};
exports.singleCategory = singleCategory;
let categoryStatus = async (req, res, next) => {
    try {
        let { ids } = req.body;
        if (ids.length == 0) {
            return next(new errorMiddleware_1.AppError("Please select at least one category", 400));
        }
        await categoryModel_1.default.updateMany({ _id: { $in: ids } }, {
            $set: [
                {
                    "categoryStatus": {
                        $not: "$categoryStatus"
                    }
                }
            ]
        });
        return res.status(200).json({
            status: true,
            message: "Category status updated successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.categoryStatus = categoryStatus;