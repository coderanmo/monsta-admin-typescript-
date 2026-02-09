import { Navigate, Outlet } from "react-router-dom"

export default function AuthRoutes() {
    let getToket = localStorage.getItem("token") as string
    if (getToket) {
        return <Navigate to="/home" replace />
    }
    return (
        <Outlet />
    )
}       