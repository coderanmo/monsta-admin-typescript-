import type { LoginForm } from "@/common/Login";
import api from "./axiosInstance";

/**
 * Handles administrator login
 */
export const adminLogin = async (data: LoginForm) => {
    return await api.post("/login", data);
}