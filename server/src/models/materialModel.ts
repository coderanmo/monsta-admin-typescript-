import mongoose, { Document, Schema } from "mongoose";

export interface IMaterial extends Document {
    materialName: string;
    materialSlug: string;
    materialOrder: number;
    materialStatus: boolean;
}

const materialSchema = new Schema<IMaterial>({
    materialName: {
        type: String,
        required: true,
        trim: true
    },
    materialSlug: {
        type: String,
        required: true,
        unique: true
    },
    materialOrder: {
        type: Number,
        required: true,
        unique: true
    },
    materialStatus: {
        type: Boolean,
        default: true
    },
}, {
    timestamps: true
});

const Material = mongoose.model<IMaterial>("Material", materialSchema);

export default Material;
