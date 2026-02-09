"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.materialStatus = exports.getSingleMaterial = exports.materialDelete = exports.materialUpdate = exports.materialView = exports.materialInsert = void 0;
const errorMiddleware_1 = require("../../common/errorMiddleware");
const materialModel_1 = __importDefault(require("../../models/materialModel"));
const slugify_1 = __importDefault(require("../../common/slugify"));
let materialInsert = async (req, res, next) => {
    try {
        let { materialName, materialCode, materialOrder } = req.body;
        if (!materialName || !materialCode || !materialOrder) {
            return next(new errorMiddleware_1.AppError("All fields are required", 400));
        }
        const slug = (0, slugify_1.default)(materialName);
        let insertObj = { materialName, materialCode, materialOrder, materialSlug: slug };
        let material = new materialModel_1.default(insertObj);
        await material.save();
        return res.status(200).json({
            status: true,
            message: "Material inserted successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.materialInsert = materialInsert;
let materialView = async (req, res, next) => {
    try {
        let material = await materialModel_1.default.find();
        return res.status(200).json({
            status: true,
            data: material
        });
    }
    catch (error) {
        next(error);
    }
};
exports.materialView = materialView;
let materialUpdate = async (req, res, next) => {
    try {
        let { materialName, materialCode, materialOrder } = req.body;
        if (!materialName || !materialCode || !materialOrder) {
            return next(new errorMiddleware_1.AppError("All fields are required", 400));
        }
        const slug = (0, slugify_1.default)(materialName);
        let updateObj = { materialName, materialCode, materialOrder, materialSlug: slug };
        await materialModel_1.default.findByIdAndUpdate({ _id: req.params.id }, updateObj, { new: true });
        return res.status(200).json({
            status: true,
            message: "Material updated successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.materialUpdate = materialUpdate;
let materialDelete = async (req, res, next) => {
    try {
        await materialModel_1.default.findByIdAndDelete({ _id: req.params.id });
        return res.status(200).json({
            status: true,
            message: "Material deleted successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.materialDelete = materialDelete;
let getSingleMaterial = async (req, res, next) => {
    try {
        let material = await materialModel_1.default.findById({ _id: req.params.id });
        return res.status(200).json({
            status: true,
            data: material
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getSingleMaterial = getSingleMaterial;
let materialStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const material = await materialModel_1.default.findById(id);
        if (!material) {
            return next(new errorMiddleware_1.AppError("Material not found", 404));
        }
        material.materialStatus = !material.materialStatus;
        await material.save();
        return res.status(200).json({
            status: true,
            message: "Material status updated successfully",
            data: material
        });
    }
    catch (error) {
        next(error);
    }
};
exports.materialStatus = materialStatus;
//# sourceMappingURL=materialController.js.map