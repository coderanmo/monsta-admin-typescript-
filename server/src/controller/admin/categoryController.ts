import { Request, Response, NextFunction } from "express";
import Category from "../../models/categoryModel";
import { AppError } from "../../common/errorMiddleware";
import generateSlug from "../../common/slugify";

export let categoryInsert = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let insertObj = { ...req.body }
        if (!req.file) {
            return next(new AppError("Image is required", 400));
        }
        if (!insertObj.categoryName || !insertObj.categoryOrder) {
            return next(new AppError("All fields are required", 400));
        }
        if (req.file) {
            if (req.file.filename) {
                insertObj.categoryImage = req.file.filename
            }
        }
        const slug = generateSlug(insertObj.categoryName);
        insertObj.categorySlug = slug
        let category = new Category(insertObj)
        await category.save()
        return res.status(200).json({
            status: true,
            message: "Category inserted successfully"
        })
    } catch (error) {
        next(error)
    }
}

export let categoryUpdate = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let updateObj = { ...req.body }
        if (!req.file) {
            return next(new AppError("Image is required", 400));
        }
        if (!updateObj.categoryName || !updateObj.categoryOrder) {
            return next(new AppError("All fields are required", 400));
        }
        if (req.file) {
            if (req.file.filename) {
                updateObj.categoryImage = req.file.filename
            }
        }
        const slug = generateSlug(updateObj.categoryName);
        updateObj.categorySlug = slug
        await Category.findByIdAndUpdate({ _id: req.params.id }, { $set: updateObj })
        return res.status(200).json({
            status: true,
            message: "Category updated successfully"
        })
    } catch (error) {
        next(error)
    }
}

export let categoryDelete = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await Category.findByIdAndDelete({ _id: req.params.id })
        return res.status(200).json({
            status: true,
            message: "Category deleted successfully"
        })
    } catch (error) {
        next(error)
    }
}

export let categoryList = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let category = await Category.find()
        return res.status(200).json({
            status: true,
            message: "Category list fetched successfully",
            data: category
        })
    } catch (error) {
        next(error)
    }
}
export let singleCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let category = await Category.findById({ _id: req.params.id })
        return res.status(200).json({
            status: true,
            message: "Category detail fetched successfully",
            data: category
        })
    } catch (error) {
        next(error)
    }
}

export let categoryStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let { ids } = req.body
        if (ids.length == 0) {
            return next(new AppError("Please select at least one category", 400))
        }
        await Category.updateMany({ _id: { $in: ids } }, {
            $set: [
                {
                    "categoryStatus": {
                        $not: "$categoryStatus"
                    }
                }
            ]
        })
        return res.status(200).json({
            status: true,
            message: "Category status updated successfully"
        })
    } catch (error) {
        next(error)
    }
}