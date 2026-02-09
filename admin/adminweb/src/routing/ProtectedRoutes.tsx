import { Navigate, Outlet } from "react-router-dom"

export default function ProtectedRoutes() {
    let getToken = localStorage.getItem("token") as string
    if (!getToken) {
        return <Navigate to="/" />
    }
    return (
        <Outlet />
    )
}           