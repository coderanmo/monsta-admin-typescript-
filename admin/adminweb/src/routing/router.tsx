import { createBrowserRouter } from "react-router-dom";
import PublicRoute from "./PublicRoute";
import Login from "../common/Login";
import ForgetPassword from "../common/ForgetPassword";
import Dashboard from "../features/dashboard/Dashboard";
import { Layout } from "../layout/Layput";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <PublicRoute />,
        children: [
            {
                path: "/",
                element: <Login />
            },
            {
                path: "/forget-password",
                element: <ForgetPassword />
            }
        ]
    },
    {
        path: "/home",
        element: <Layout />,
        children: [
            {
                path: "/home",
                element: <Dashboard />
            }
        ]
    }
])  