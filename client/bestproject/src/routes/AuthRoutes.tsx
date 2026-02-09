import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../redux/store/Store';

/**
 * AuthRoute - Wrapper for authentication pages (Login, Register)
 * If user is already authenticated, redirect to dashboard
 * Otherwise, render the auth page
 */
export default function AuthRoute() {
    const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

    // If already logged in, redirect to dashboard
    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    // Otherwise, show the auth page (Login/Register)
    return <Outlet />;
}
