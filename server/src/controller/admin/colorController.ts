import { Request, Response, NextFunction } from "express";
import Color from "../../models/colorModel";
import { AppError } from "../../common/errorMiddleware";
import generateSlug from "../../common/slugify";

export let colorInsert = async (req: Request, res: Response, next: NextFunction) => {
    console.log(req.body);

    try {
        let { colorName, colorCode, colorOrder } = req.body
        if (!colorName || !colorCode || !colorOrder) {
            return next(new AppError("All fields are required", 400));
        }
        const slug = generateSlug(colorName);
        let insertObj = { colorName, colorCode, colorOrder, colorSlug: slug }
        let color = new Color(insertObj)
        await color.save()
        return res.status(200).json({
            status: true,
            message: "Color inserted successfully"
        })
    } catch (error) {
        next(error)
    }
}
export let colorView = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let color = await Color.find()
        return res.status(200).json({
            status: true,
            data: color
        })
    } catch (error) {
        next(error)
    }
}

export let colorUpdate = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let { colorName, colorCode, colorOrder } = req.body
        if (!colorName || !colorCode || !colorOrder) {
            return next(new AppError("All fields are required", 400));
        }
        const slug = generateSlug(colorName);
        let updateObj = { colorName, colorCode, colorOrder, colorSlug: slug }
        await Color.findByIdAndUpdate({ _id: req.params.id }, updateObj, { new: true })
        return res.status(200).json({
            status: true,
            message: "Color updated successfully"
        })
    } catch (error) {
        next(error)
    }
}
export let colorDelete = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await Color.findByIdAndDelete({ _id: req.params.id })
        return res.status(200).json({
            status: true,
            message: "Color deleted successfully"
        })
    } catch (error) {
        next(error)
    }
}
export let getSingleColor = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let color = await Color.findById({ _id: req.params.id })
        return res.status(200).json({
            status: true,
            data: color
        })
    } catch (error) {
        next(error)
    }
}

export let colorStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let { id } = req.body
        await Color.findByIdAndUpdate({ _id: id }, {
            $set: [
                {
                    "colorStatus": {
                        $not: "$colorStatus"
                    }
                }
            ]
        })
        return res.status(200).json({
            status: true,
            message: "Color status updated successfully"
        })
    } catch (error) {
        next(error)
    }
}

