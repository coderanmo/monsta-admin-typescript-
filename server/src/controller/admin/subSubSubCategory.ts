import { Request, Response, NextFunction } from "express";
import { AppError } from "../../common/errorMiddleware";
import generateSlug from "../../common/slugify";
import SubSubCategory from "../../models/subSubCategory";

export let subSubCategoryInsert = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let insertObj = { ...req.body }
        if (!req.file) {
            return next(new AppError("Image is required", 400));
        }
        if (!insertObj.subSubCategoryName || !insertObj.subSubCategoryOrder || !insertObj.subCategory || !insertObj.category) {
            return next(new AppError("All fields are required", 400));
        }
        if (req.file) {
            if (req.file.filename) {
                insertObj.subSubCategoryImage = req.file.filename
            }
        }
        const slug = generateSlug(insertObj.subSubCategoryName);
        insertObj.subSubCategorySlug = slug
        let subSubCategory = new SubSubCategory(insertObj)
        await subSubCategory.save()
        return res.status(200).json({
            status: true,
            message: "Sub Sub Category inserted successfully"
        })
    } catch (error) {
        next(error)
    }
}

export let subSubCategoryUpdate = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let updateObj = { ...req.body }
        if (!req.file) {
            return next(new AppError("Image is required", 400));
        }
        if (!updateObj.subSubCategoryName || !updateObj.subSubCategoryOrder || !updateObj.subCategory || !updateObj.category || !updateObj.subSubCategory) {
            return next(new AppError("All fields are required", 400));
        }
        if (req.file) {
            if (req.file.filename) {
                updateObj.subSubCategoryImage = req.file.filename
            }
        }
        const slug = generateSlug(updateObj.subSubCategoryName);
        updateObj.subSubCategorySlug = slug
        await SubSubCategory.findByIdAndUpdate({ _id: req.params.id }, { $set: updateObj })
        return res.status(200).json({
            status: true,
            message: "Sub Sub Category updated successfully"
        })
    } catch (error) {
        next(error)
    }
}

export let subSubCategoryDelete = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await SubSubCategory.findByIdAndDelete({ _id: req.params.id })
        return res.status(200).json({
            status: true,
            message: "Sub Sub Category deleted successfully"
        })
    } catch (error) {
        next(error)
    }
}

export let subSubCategoryList = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let subSubCategory = await SubSubCategory.find()
        return res.status(200).json({
            status: true,
            message: "Sub Sub Category list fetched successfully",
            data: subSubCategory
        })
    } catch (error) {
        next(error)
    }
}
export let singleSubSubCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let subSubCategory = await SubSubCategory.findById({ _id: req.params.id })
        return res.status(200).json({
            status: true,
            message: "Sub Sub Category detail fetched successfully",
            data: subSubCategory
        })
    } catch (error) {
        next(error)
    }
}

export let subSubCategoryStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let { ids } = req.body
        if (ids.length == 0) {
            return next(new AppError("Please select at least one sub sub category", 400))
        }
        await SubSubCategory.updateMany({ _id: { $in: ids } }, {
            $set: [
                {
                    "subSubCategoryStatus": {
                        $not: "$subSubCategoryStatus"
                    }
                }
            ]
        })
        return res.status(200).json({
            status: true,
            message: "Sub Sub Category status updated successfully"
        })
    } catch (error) {
        next(error)
    }
}       