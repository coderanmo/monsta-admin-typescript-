import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash, FaUserLock } from "react-icons/fa";
import { Link } from "react-router-dom";
import { adminLogin } from "../api/postApi";

export interface LoginForm {
    email: string;
    password: string;
};

export interface LoginResponse {
    status: boolean;
    message: string;
    data: LoginForm
}

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState<string>("");
    const [isLoading, setIsLoading] = useState(false);
    const { register, handleSubmit, formState: { errors }, } = useForm<LoginForm>();

    const onSubmit = async (data: LoginForm) => {
        try{
             const resApi = await adminLogin(data);
            const resFinal = resApi.data;
            if(resFinal.status)
            {
                setError("");
                setIsLoading(false);
            }
            else
            {
                setError(resFinal.message);
                setIsLoading(false);    
            }
        }
        catch(err){
            setError(err.message);
            setIsLoading(false);        
        }
    };

    
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center px-4 font-sans">

            {/* Card */}
            <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 sm:p-8">

                {/* Header */}
                <div className="text-center mb-6">

                    <div className="flex justify-center mb-3 text-blue-600 text-3xl sm:text-4xl">
                        <FaUserLock />
                    </div>

                    <h2 className="font-bold text-gray-800 text-xl sm:text-2xl md:text-3xl tracking-tight">
                        Welcome Back
                    </h2>

                    <p className="text-gray-500 mt-1 text-sm sm:text-base">
                        Login to your account
                    </p>

                </div>

                {/* Error Alert */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg text-red-700 text-sm animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="flex items-center gap-3">
                            <span className="font-bold">Error:</span>
                            <span>{error}</span>
                        </div>
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">

                    {/* Email */}
                    <div>
                        <label className="block font-medium mb-1.5 text-gray-700 text-sm sm:text-base">
                            Email
                        </label>

                        <input
                            type="email"
                            placeholder="admin@gmail.com"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^\S+@\S+$/i,
                                    message: "Invalid email address",
                                },
                            })}
                            className={`w-full px-4 py-2.5 border rounded-lg outline-none transition-all
                                        focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm sm:text-base
                                        ${errors.email ? "border-red-300 bg-red-50/30" : "border-gray-200"}`}
                        />

                        {errors.email && (
                            <p className="text-red-500 mt-1.5 text-xs sm:text-sm font-medium">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block font-medium mb-1.5 text-gray-700 text-sm sm:text-base">
                            Password
                        </label>

                        <div className="relative">

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="********"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 6,
                                        message: "Minimum 6 characters",
                                    },
                                })}
                                className={`w-full px-4 py-2.5 border rounded-lg outline-none pr-10 transition-all
                                            focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm sm:text-base
                                            ${errors.password ? "border-red-300 bg-red-50/30" : "border-gray-200"}`}
                            />

                            {/* Eye Icon */}
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                            </button>

                        </div>

                        {errors.password && (
                            <p className="text-red-500 mt-1.5 text-xs sm:text-sm font-medium">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* Forgot */}
                    <div className="text-right">
                        <Link to="/forget-password" className="text-blue-600 font-medium hover:text-blue-700 hover:underline text-xs sm:text-sm">
                            Forgot password?
                        </Link>
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`w-full py-3 rounded-xl font-bold transition-all shadow-lg
                                   shadow-blue-500/20 text-sm sm:text-base
                                   ${isLoading
                                ? "bg-blue-400 cursor-not-allowed text-blue-50"
                                : "bg-blue-600 hover:bg-blue-700 text-white active:scale-[0.98] cursor-pointer"}`}
                    >
                        {isLoading ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Logging in...
                            </span>
                        ) : "Login"}
                    </button>

                </form>

                {/* Divider */}
                <div className="flex items-center my-6 sm:my-8">
                    <div className="flex-1 border-t border-gray-100"></div>

                    <span className="px-4 text-gray-400 text-xs sm:text-sm font-medium uppercase tracking-wider">
                        OR
                    </span>

                    <div className="flex-1 border-t border-gray-100"></div>
                </div>

                {/* Social Buttons */}
                <div className="flex gap-4">

                    <button
                        type="button"
                        className="w-1/2 border border-gray-200 py-2.5 rounded-xl font-medium
                                        hover:bg-gray-50 hover:border-gray-300 transition-all text-sm sm:text-base cursor-pointer">
                        Google
                    </button>

                    <button
                        type="button"
                        className="w-1/2 border border-gray-200 py-2.5 rounded-xl font-medium
                                   hover:bg-gray-50 hover:border-gray-300 transition-all text-sm sm:text-base cursor-pointer">
                        GitHub
                    </button>

                </div>

                {/* Footer */}
                <p className="text-center text-gray-400 mt-8 text-xs sm:text-sm font-medium">
                    © 2026 Admin Panel • Secure Login
                </p>

            </div>
        </div>
    );
}

