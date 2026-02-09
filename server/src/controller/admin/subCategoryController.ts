import { Request, Response, NextFunction } from "express";
import { AppError } from "../../common/errorMiddleware";
import generateSlug from "../../common/slugify";
import SubCategory from "../../models/subCategoryMode";

export let subCategoryInsert = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let insertObj = { ...req.body }
        if (!req.file) {
            return next(new AppError("Image is required", 400));
        }
        if (!insertObj.subCategoryName || !insertObj.subCategoryOrder || !insertObj.category) {
            return next(new AppError("All fields are required", 400));
        }
        if (req.file) {
            if (req.file.filename) {
                insertObj.subCategoryImage = req.file.filename
            }
        }
        const slug = generateSlug(insertObj.subCategoryName);
        insertObj.subCategorySlug = slug
        let subCategory = new SubCategory(insertObj)
        await subCategory.save()
        return res.status(200).json({
            status: true,
            message: "Sub Category inserted successfully"
        })
    } catch (error) {
        next(error)
    }
}

export let subCategoryUpdate = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let updateObj = { ...req.body }
        if (!req.file) {
            return next(new AppError("Image is required", 400));
        }
        if (!updateObj.subCategoryName || !updateObj.subCategoryOrder || !updateObj.category) {
            return next(new AppError("All fields are required", 400));
        }
        if (req.file) {
            if (req.file.filename) {
                updateObj.subCategoryImage = req.file.filename
            }
        }
        const slug = generateSlug(updateObj.subCategoryName);
        updateObj.subCategorySlug = slug
        await SubCategory.findByIdAndUpdate({ _id: req.params.id }, { $set: updateObj })
        return res.status(200).json({
            status: true,
            message: "Sub Category updated successfully"
        })
    } catch (error) {
        next(error)
    }
}

export let subCategoryDelete = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await SubCategory.findByIdAndDelete({ _id: req.params.id })
        return res.status(200).json({
            status: true,
            message: "Sub Category deleted successfully"
        })
    } catch (error) {
        next(error)
    }
}

export let subCategoryList = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let subCategory = await SubCategory.find()
        return res.status(200).json({
            status: true,
            message: "Sub Category list fetched successfully",
            data: subCategory
        })
    } catch (error) {
        next(error)
    }
}
export let singleSubCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let subCategory = await SubCategory.findById({ _id: req.params.id })
        return res.status(200).json({
            status: true,
            message: "Sub Category detail fetched successfully",
            data: subCategory
        })
    } catch (error) {
        next(error)
    }
}

export let subCategoryStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let { ids } = req.body
        if (ids.length == 0) {
            return next(new AppError("Please select at least one sub category", 400))
        }
        await SubCategory.updateMany({ _id: { $in: ids } }, {
            $set: [
                {
                    "subCategoryStatus": {
                        $not: "$subCategoryStatus"
                    }
                }
            ]
        })
        return res.status(200).json({
            status: true,
            message: "Sub Category status updated successfully"
        })
    } catch (error) {
        next(error)
    }
}   
