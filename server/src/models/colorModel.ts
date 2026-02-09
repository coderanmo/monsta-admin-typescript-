import mongoose, { Document, Schema } from "mongoose";

export interface IColor extends Document {
    colorName: string;
    colorCode: string;
    colorSlug: string;
    colorOrder: number;
    colorStatus: boolean;
}

const colorSchema = new Schema<IColor>({
    colorName: {
        type: String,
        required: true,
        trim: true
    },
    colorCode: {
        type: String,
        required: true,
        unique: true
    },
    colorSlug: {
        type: String,
        required: true,
        unique: true
    },
    colorOrder: {
        type: Number,
        required: true,
        unique: true
    },
    colorStatus: {
        type: Boolean,
        default: true
    },
}, {
    timestamps: true
});

const Color = mongoose.model<IColor>("Color", colorSchema);

export default Color;




