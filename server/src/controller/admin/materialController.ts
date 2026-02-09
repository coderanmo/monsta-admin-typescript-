import { AppError } from "../../common/errorMiddleware";
import { NextFunction, Request, Response } from "express";
import Material from "../../models/materialModel";
import generateSlug from "../../common/slugify";

export let materialInsert = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let { materialName, materialCode, materialOrder } = req.body
        if (!materialName || !materialCode || !materialOrder) {
            return next(new AppError("All fields are required", 400));
        }
        const slug = generateSlug(materialName);
        let insertObj = { materialName, materialCode, materialOrder, materialSlug: slug }
        let material = new Material(insertObj)
        await material.save()
        return res.status(200).json({
            status: true,
            message: "Material inserted successfully"
        })
    } catch (error) {
        next(error)
    }
}

export let materialView = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let material = await Material.find()
        return res.status(200).json({
            status: true,
            data: material
        })
    } catch (error) {
        next(error)
    }
}

export let materialUpdate = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let { materialName, materialCode, materialOrder } = req.body
        if (!materialName || !materialCode || !materialOrder) {
            return next(new AppError("All fields are required", 400));
        }
        const slug = generateSlug(materialName);
        let updateObj = { materialName, materialCode, materialOrder, materialSlug: slug }
        await Material.findByIdAndUpdate({ _id: req.params.id }, updateObj, { new: true })
        return res.status(200).json({
            status: true,
            message: "Material updated successfully"
        })
    } catch (error) {
        next(error)
    }
}




export let materialDelete = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await Material.findByIdAndDelete({ _id: req.params.id })
        return res.status(200).json({
            status: true,
            message: "Material deleted successfully"
        })
    } catch (error) {
        next(error)
    }
}

export let getSingleMaterial = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let material = await Material.findById({ _id: req.params.id })
        return res.status(200).json({
            status: true,
            data: material
        })
    } catch (error) {
        next(error)
    }
}

export let materialStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const material = await Material.findById(id);

        if (!material) {
            return next(new AppError("Material not found", 404));
        }

        material.materialStatus = !material.materialStatus;
        await material.save();

        return res.status(200).json({
            status: true,
            message: "Material status updated successfully",
            data: material
        })
    } catch (error) {
        next(error)
    }
}