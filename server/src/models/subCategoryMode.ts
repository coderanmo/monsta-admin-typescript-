import mongoose, { Document, Schema } from "mongoose";

export interface ISubCategory extends Document {
    category: Schema.Types.ObjectId;
    subCategoryName: string;
    subCategoryImage: string;
    subCategorySlug: string;
    subCategoryOrder: number;
    subCategoryStatus: boolean;
}

const subCategorySchema = new Schema<ISubCategory>({
    category: {
        type: Schema.Types.ObjectId,
        ref: "Category"
    },
    subCategoryName: {
        type: String,
        required: true,
        trim: true
    },
    subCategoryImage: {
        type: String,
        required: true
    },
    subCategorySlug: {
        type: String,
        required: true,
        unique: true
    },
    subCategoryOrder: {
        type: Number,
        required: true,
        unique: true
    },
    subCategoryStatus: {
        type: Boolean,
        default: true
    },
}, {
    timestamps: true
});

const SubCategory = mongoose.model<ISubCategory>("SubCategory", subCategorySchema);

export default SubCategory;
