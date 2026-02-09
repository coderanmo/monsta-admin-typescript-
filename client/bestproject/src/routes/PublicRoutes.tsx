import { Outlet } from 'react-router-dom';

/**
 * PublicRoute - Wrapper for public pages (Home, About, Contact)
 * Accessible to all users regardless of authentication status
 */
export default function PublicRoute() {
    // Always render the public page
    return <Outlet />;
}
