import mongoose, { Document, Schema } from "mongoose";

export interface IUserAuth extends Document {
    userImage?: string;
    userName: string;
    userEmail: string;
    userPassword: string;
    isEmailVerified: boolean;
    refreshToken?: string;
    userStatus: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const userAuthSchema = new Schema<IUserAuth>(
    {
        userImage: {
            type: String,
            default: "",
        },
        userName: {
            type: String,
            required: true,
            trim: true,
        },
        userEmail: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },
        userPassword: {
            type: String,
            required: true,
            minlength: 6,
            select: false, // hide password by default
        },
        isEmailVerified: {
            type: Boolean,
            default: false,
        },
        refreshToken: {
            type: String,
            default: null,
        },
        userStatus: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true, // adds createdAt & updatedAt
    }
);

/* Model */
const UserAuth = mongoose.model<IUserAuth>("UserAuth", userAuthSchema);

export default UserAuth;
