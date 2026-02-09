import { useForm } from "react-hook-form";
import { FaEnvelope, FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

type ForgotForm = {
    email: string;
};

export default function ForgetPassword() {
    const { register, handleSubmit, formState: { errors } } = useForm<ForgotForm>();

    const onSubmit = (data: ForgotForm) => {
        console.log("Reset Request:", data);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center px-4">

            {/* Card */}
            <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 sm:p-8">

                {/* Header */}
                <div className="text-center mb-6">

                    <div className="flex justify-center mb-3 text-blue-600 text-3xl sm:text-4xl">
                        <FaEnvelope />
                    </div>

                    <h2 className="font-bold text-gray-800 text-xl sm:text-2xl md:text-3xl">
                        Forgot Password
                    </h2>

                    <p className="text-gray-500 mt-1 text-sm sm:text-base">
                        Enter your email to reset password
                    </p>

                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                >

                    {/* Email */}
                    <div>
                        <label className="block font-medium mb-1 text-sm sm:text-base">
                            Email Address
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
                            className={`w-full px-3 sm:px-4 py-2 border rounded-lg outline-none
                                         focus:ring-2 focus:ring-blue-500 text-sm sm:text-base
                                       ${errors.email ? "border-red-500" : ""}`}
                        />

                        {errors.email && (
                            <p className="text-red-500 mt-1 text-xs sm:text-sm">
                                {errors.email.message}
                            </p>
                        )}

                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        className="cursor-pointer  w-full bg-blue-600 hover:bg-blue-700
                                   text-white py-2 rounded-lg font-semibold transition
                                    text-sm sm:text-base"
                    >
                        Send Reset Link
                    </button>

                </form>

                {/* Back to Login */}
                <div className="text-center mt-6">

                    <Link
                        to="/"
                        className="inline-flex items-center gap-2
                                   text-blue-600 hover:underline
                                   text-sm sm:text-base"
                    >
                        <FaArrowLeft />
                        Back to Login
                    </Link>

                </div>

                {/* Footer */}
                <p className="text-center text-gray-500 mt-6 text-xs sm:text-sm">
                    © 2026 Admin Panel
                </p>

            </div>
        </div>
    );
}
