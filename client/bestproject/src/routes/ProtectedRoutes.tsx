import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../redux/store/Store';

/**
 * ProtectedRoute - Wrapper for protected pages (Dashboard, Profile, Settings)
 * Requires user to be authenticated
 * If not authenticated, redirect to login page
 */
export default function ProtectedRoute() {
    const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

    // If not logged in, redirect to login page
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Otherwise, render the protected page
    return <Outlet />;
}
