import mongoose, { Document, Schema } from "mongoose";

export interface ICategory extends Document {
    categoryName: string;
    categoryImage: string;
    categorySlug: string;
    categoryOrder: number;
    categoryStatus: boolean;
}

const categorySchema = new Schema<ICategory>({
    categoryName: {
        type: String,
        required: true,
        trim: true
    },
    categoryImage: {
        type: String,
        required: true
    },
    categorySlug: {
        type: String,
        required: true,
        unique: true
    },
    categoryOrder: {
        type: Number,
        required: true,
        unique: true
    },
    categoryStatus: {
        type: Boolean,
        default: true
    },
}, {
    timestamps: true
});

const Category = mongoose.model<ICategory>("Category", categorySchema);

export default Category;


