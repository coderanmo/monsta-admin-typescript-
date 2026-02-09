import mongoose, { Document, Schema } from "mongoose";

export interface ISubSubCategory extends Document {
    category: Schema.Types.ObjectId;
    subCategory: Schema.Types.ObjectId;
    subSubCategoryName: string;
    subSubCategoryImage: string;
    subSubCategorySlug: string;
    subSubCategoryOrder: number;
    subSubCategoryStatus: boolean;
}

const subSubCategorySchema = new Schema<ISubSubCategory>({
    category: {
        type: Schema.Types.ObjectId,
        ref: "Category"
    },
    subCategory: {
        type: Schema.Types.ObjectId,
        ref: "SubCategory"
    },
    subSubCategoryName: {
        type: String,
        required: true,
        trim: true
    },
    subSubCategoryImage: {
        type: String,
        required: true
    },
    subSubCategorySlug: {
        type: String,
        required: true,
        unique: true
    },
    subSubCategoryOrder: {
        type: Number,
        required: true,
        unique: true
    },
    subSubCategoryStatus: {
        type: Boolean,
        default: true
    },
}, {
    timestamps: true
});

const SubSubCategory = mongoose.model<ISubSubCategory>("SubSubCategory", subSubCategorySchema);

export default SubSubCategory;
