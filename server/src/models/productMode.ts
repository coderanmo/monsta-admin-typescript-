import mongoose, { Document, Schema } from "mongoose";

export interface IProduct extends Document {
    color: Schema.Types.ObjectId;
    material: Schema.Types.ObjectId;
    category: Schema.Types.ObjectId;
    subCategory: Schema.Types.ObjectId;
    subSubCategory: Schema.Types.ObjectId;
    productName: string;
    productFrontImage: string;
    productBackImage: string;
    productMultipleImage: string[];
    productSlug: string;
    productOrder: number;
    productStatus: boolean;
}

const productSchema = new Schema<IProduct>({
    color: {
        type: Schema.Types.ObjectId,
        ref: "Color"
    },
    material: {
        type: Schema.Types.ObjectId,
        ref: "Material"
    },
    category: {
        type: Schema.Types.ObjectId,
        ref: "Category"
    },
    subCategory: {
        type: Schema.Types.ObjectId,
        ref: "SubCategory"
    },
    subSubCategory: {
        type: Schema.Types.ObjectId,
        ref: "SubSubCategory"
    },
    productName: {
        type: String,
        required: true,
        trim: true
    },
    productFrontImage: {
        type: String,
        required: true
    },
    productBackImage: {
        type: String,
        required: true
    },
    productMultipleImage: {
        type: [String],
        required: true
    },
    productSlug: {
        type: String,
        required: true,
        unique: true
    },
    productOrder: {
        type: Number,
        required: true,
        unique: true
    },
    productStatus: {
        type: Boolean,
        default: true
    },
}, {
    timestamps: true
});

const Product = mongoose.model<IProduct>("Product", productSchema);

export default Product;
