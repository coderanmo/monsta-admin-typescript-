"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.colorStatus = exports.getSingleColor = exports.colorDelete = exports.colorUpdate = exports.colorView = exports.colorInsert = void 0;
const colorModel_1 = __importDefault(require("../../models/colorModel"));
const errorMiddleware_1 = require("../../common/errorMiddleware");
const slugify_1 = __importDefault(require("../../common/slugify"));
let colorInsert = async (req, res, next) => {
    console.log(req.body);
    try {
        let { colorName, colorCode, colorOrder } = req.body;
        if (!colorName || !colorCode || !colorOrder) {
            return next(new errorMiddleware_1.AppError("All fields are required", 400));
        }
        const slug = (0, slugify_1.default)(colorName);
        let insertObj = { colorName, colorCode, colorOrder, colorSlug: slug };
        let color = new colorModel_1.default(insertObj);
        await color.save();
        return res.status(200).json({
            status: true,
            message: "Color inserted successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.colorInsert = colorInsert;
let colorView = async (req, res, next) => {
    try {
        let color = await colorModel_1.default.find();
        return res.status(200).json({
            status: true,
            data: color
        });
    }
    catch (error) {
        next(error);
    }
};
exports.colorView = colorView;
let colorUpdate = async (req, res, next) => {
    try {
        let { colorName, colorCode, colorOrder } = req.body;
        if (!colorName || !colorCode || !colorOrder) {
            return next(new errorMiddleware_1.AppError("All fields are required", 400));
        }
        const slug = (0, slugify_1.default)(colorName);
        let updateObj = { colorName, colorCode, colorOrder, colorSlug: slug };
        await colorModel_1.default.findByIdAndUpdate({ _id: req.params.id }, updateObj, { new: true });
        return res.status(200).json({
            status: true,
            message: "Color updated successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.colorUpdate = colorUpdate;
let colorDelete = async (req, res, next) => {
    try {
        await colorModel_1.default.findByIdAndDelete({ _id: req.params.id });
        return res.status(200).json({
            status: true,
            message: "Color deleted successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.colorDelete = colorDelete;
let getSingleColor = async (req, res, next) => {
    try {
        let color = await colorModel_1.default.findById({ _id: req.params.id });
        return res.status(200).json({
            status: true,
            data: color
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getSingleColor = getSingleColor;
let colorStatus = async (req, res, next) => {
    try {
        let { id } = req.body;
        await colorModel_1.default.findByIdAndUpdate({ _id: id }, {
            $set: [
                {
                    "colorStatus": {
                        $not: "$colorStatus"
                    }
                }
            ]
        });
        return res.status(200).json({
            status: true,
            message: "Color status updated successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
exports.colorStatus = colorStatus;
//# sourceMappingURL=colorController.js.map