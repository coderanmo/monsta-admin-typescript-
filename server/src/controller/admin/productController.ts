import { Request, Response, NextFunction } from "express";
import { AppError } from "../../common/errorMiddleware";
import generateSlug from "../../common/slugify";
import Product from "../../models/productMode";

export let productInsert = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let insertObj = { ...req.body };

        if (!req.files || typeof req.files !== 'object') {
            return next(new AppError("Images are required", 400));
        }

        const files = req.files as { [fieldname: string]: Express.Multer.File[] };

        // Validate required fields
        if (!insertObj.productName || !insertObj.productOrder || !insertObj.category ||
            !insertObj.subCategory || !insertObj.subSubCategory || !insertObj.color || !insertObj.material) {
            return next(new AppError("All fields are required", 400));
        }

        // Handle productFrontImage
        if (files.productFrontImage && files.productFrontImage[0]) {
            insertObj.productFrontImage = files.productFrontImage[0].filename;
        } else {
            return next(new AppError("Product front image is required", 400));
        }

        // Handle productBackImage
        if (files.productBackImage && files.productBackImage[0]) {
            insertObj.productBackImage = files.productBackImage[0].filename;
        } else {
            return next(new AppError("Product back image is required", 400));
        }

        // Handle productMultipleImage
        if (files.productMultipleImage && files.productMultipleImage.length > 0) {
            insertObj.productMultipleImage = files.productMultipleImage.map(file => file.filename);
        } else {
            return next(new AppError("Product multiple images are required", 400));
        }

        const slug = generateSlug(insertObj.productName);
        insertObj.productSlug = slug;

        let product = new Product(insertObj);
        await product.save();

        return res.status(200).json({
            status: true,
            message: "Product inserted successfully"
        });
    } catch (error) {
        next(error);
    }
};

export let productUpdate = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let updateObj = { ...req.body };

        // Validate required fields (excluding images as they might be optional on update)
        if (!updateObj.productName || !updateObj.productOrder || !updateObj.category ||
            !updateObj.subCategory || !updateObj.subSubCategory || !updateObj.color || !updateObj.material) {
            return next(new AppError("All fields are required", 400));
        }

        // Handle image updates if provided
        if (req.files && typeof req.files === 'object') {
            const files = req.files as { [fieldname: string]: Express.Multer.File[] };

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

        const slug = generateSlug(updateObj.productName);
        updateObj.productSlug = slug;

        await Product.findByIdAndUpdate({ _id: req.params.id }, { $set: updateObj });

        return res.status(200).json({
            status: true,
            message: "Product updated successfully"
        });
    } catch (error) {
        next(error);
    }
};

export let productDelete = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await Product.findByIdAndDelete({ _id: req.params.id });
        return res.status(200).json({
            status: true,
            message: "Product deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

export let productList = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let product = await Product.find()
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
    } catch (error) {
        next(error);
    }
};

export let singleProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let product = await Product.findById({ _id: req.params.id })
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
    } catch (error) {
        next(error);
    }
};

export let productStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let { ids } = req.body;
        if (ids.length == 0) {
            return next(new AppError("Please select at least one product", 400));
        }

        await Product.updateMany({ _id: { $in: ids } }, {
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
    } catch (error) {
        next(error);
    }
};