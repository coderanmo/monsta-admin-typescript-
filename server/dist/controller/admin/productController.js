"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.productStatus = exports.singleProduct = exports.productList = exports.productDelete = exports.productUpdate = exports.productInsert = void 0;
const errorMiddleware_1 = require("../../common/errorMiddleware");
const slugify_1 = __importDefault(require("../../common/slugify"));
const productMode_1 = __importDefault(require("../../models/productMode"));
let productInsert = async (req, res, next) => {
    try {
        let insertObj = { ...req.body };
        if (!req.files || typeof req.files !== 'object') {
            return next(new errorMiddleware_1.AppError("Images are required", 400));
        }
        const files = req.files;
        // Validate required fields
        if (!insertObj.productName || !insertObj.productOrder || !insertObj.category ||
            !insertObj.subCategory || !insertObj.subSubCategory || !insertObj.color || !insertObj.material) {
            return next(new errorMiddleware_1.AppError("All fields are required", 400));
        }
        // Handle productFrontImage
        if (files.productFrontImage && files.productFrontImage[0]) {
            insertObj.productFrontImage = files.productFrontImage[0].filename;
        }
        else {
            return next(new errorMiddleware_1.AppError("Product front image is required", 400));
        }
        // Handle productBackImage
        if (files.productBackImage && files.productBackImage[0]) {
            insertObj.productBackImage = files.productBackImage[0].filename;
        }
        else {
            return next(new errorMiddleware_1.AppError("Product back image is required", 400));
        }
        // Handle productMultipleImage
        if (files.productMultipleImage && files.productMultipleImage.length > 0) {
            insertObj.productMultipleImage = files.productMultipleImage.map(file => file.filename);
        }
        else {
            return next(new errorMiddleware_1.AppError("Product multiple images are required", 400));
        }
        const slug = (0, slugify_1.default)(insertObj.productName);
        insertObj.productSlug = slug;
        let product = new productMode_1.default(insertObj);
        await product.save();
        return res.status(200).json({
            status: true,
            message: "Product inserted successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.productInsert = productInsert;
let productUpdate = async (req, res, next) => {
    try {
        let updateObj = { ...req.body };
        // Validate required fields (excluding images as they might be optional on update)
        if (!updateObj.productName || !updateObj.productOrder || !updateObj.category ||
            !updateObj.subCategory || !updateObj.subSubCategory || !updateObj.color || !updateObj.material) {
            return next(new errorMiddleware_1.AppError("All fields are required", 400));
        }
        // Handle image updates if provided
        if (req.files && typeof req.files === 'object') {
            const files = req.files;
            if (files.productFrontImage && files.productFrontImage[0]) {
                updateObj.productFrontImage = files.productFrontImage[0].filename;
            }
            if (files.productBackImage && files.productBackImage[0]) {
                updateObj.productBackImage = files.productBackImage[0].filename;
            }
            if (files.productMultipleImage && files.productMultipleImage.length > 0) {
                updateObj.productMultipleImage = files.productMultipleImage.map(file => file.filename);
            }
        }
        const slug = (0, slugify_1.default)(updateObj.productName);
        updateObj.productSlug = slug;
        await productMode_1.default.findByIdAndUpdate({ _id: req.params.id }, { $set: updateObj });
        return res.status(200).json({
            status: true,
            message: "Product updated successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.productUpdate = productUpdate;
let productDelete = async (req, res, next) => {
    try {
        await productMode_1.default.findByIdAndDelete({ _id: req.params.id });
        return res.status(200).json({
            status: true,
            message: "Product deleted successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.productDelete = productDelete;
let productList = async (req, res, next) => {
    try {
        let product = await productMode_1.default.find()
            .populate('color')
            .populate('material')
            .populate('category')
            .populate('subCategory')
            .populate('subSubCategory');
        return res.status(200).json({
            status: true,
            message: "Product list fetched successfully",
            data: product
        });
    }
    catch (error) {
        next(error);
    }
};
exports.productList = productList;
let singleProduct = async (req, res, next) => {
    try {
        let product = await productMode_1.default.findById({ _id: req.params.id })
            .populate('color')
            .populate('material')
            .populate('category')
            .populate('subCategory')
            .populate('subSubCategory');
        return res.status(200).json({
            status: true,
            message: "Product detail fetched successfully",
            data: product
        });
    }
    catch (error) {
        next(error);
    }
};
exports.singleProduct = singleProduct;
let productStatus = async (req, res, next) => {
    try {
        let { ids } = req.body;
        if (ids.length == 0) {
            return next(new errorMiddleware_1.AppError("Please select at least one product", 400));
        }
        await productMode_1.default.updateMany({ _id: { $in: ids } }, {
            $set: [
                {
                    "productStatus": {
                        $not: "$productStatus"
                    }
                }
            ]
        });
        return res.status(200).json({
            status: true,
            message: "Product status updated successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.productStatus = productStatus;
//# sourceMappingURL=productController.js.map