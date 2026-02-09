import mongoose, { Document, Schema } from "mongoose";

export interface ISlider extends Document {
    sliderImage: string;
    sliderName: string;
    sliderSlug: string;
    sliderOrder: number;
    sliderStatus: boolean;
}

const sliderSchema = new Schema<ISlider>({
    sliderImage: {
        type: String,
        required: true
    },
    sliderName: {
        type: String,
        required: true,
        trim: true
    },
    sliderSlug: {
        type: String,
        required: true,
        unique: true
    },
    sliderOrder: {
        type: Number,
        required: true,
        unique: true
    },
    sliderStatus: {
        type: Boolean,
        default: true
    },
}, {
    timestamps: true
});

const Slider = mongoose.model<ISlider>("Slider", sliderSchema);

export default Slider;
