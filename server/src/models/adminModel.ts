import mongoose, { Document, Schema } from "mongoose";

export interface IAdmin extends Document {
    adminImage?: string;
    adminName?: string;
    adminEmail: string;
    adminPassword: string;
    isEmailVerified: boolean;
    refreshToken?: string;
    adminStatus: boolean;
}

const adminSchema = new Schema<IAdmin>(
    {
        adminImage: {
            type: String,
            default: "",
        },
        adminName: {
            type: String,
            trim: true,
        },
        adminEmail: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        adminPassword: {
            type: String,
            required: true,
            minlength: 6,
        },
        isEmailVerified: {
            type: Boolean,
            default: false,
        },
        refreshToken: {
            type: String,
        },

        adminStatus: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);


const Admin = mongoose.model<IAdmin>("Admin", adminSchema);

export default Admin;   