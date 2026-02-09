import { createBrowserRouter } from 'react-router-dom';
import AuthRoute from './AuthRoutes';
import ProtectedRoute from './ProtectedRoutes';
import PublicRoute from './PublicRoutes';

// Layouts
import ClientLayout from '../layout/ClientLayout';

// Auth Pages
import Login from '../features/auth/Login';
import Register from '../features/auth/Register';

// Public Pages
import Home from '../features/clientpage/Home';

// Protected Pages
import Dashboard from '../features/clientpage/Dashboard';

export const router = createBrowserRouter([
    {
        element: <PublicRoute />,
        children: [
            {
                element: <ClientLayout />,
                children: [
                    {
                        path: "/",
                        element: <Home />,
                    },
                    {
                        path: "/about",
                        element: <div className="p-8"><h1>About Page</h1></div>,
                    },
                ],
            },
        ],
    },
    {
        element: <AuthRoute />,
        children: [
            {
                path: "/login",
                element: <Login />,
            },
            {
                path: "/register",
                element: <Register />,
            },
        ],
    },
    {
        element: <ProtectedRoute />,
        children: [
            {
                element: <ClientLayout />,
                children: [
                    {
                        path: "/dashboard",
                        element: <Dashboard />,
                    },
                    {
                        path: "/profile",
                        element: <div className="p-8"><h1>Profile Page</h1></div>,
                    },
                    {
                        path: "/settings",
                        element: <div className="p-8"><h1>Settings Page</h1></div>,
                    },
                    {
                        path: "/products",
                        element: <div className="p-8"><h1>Products Page</h1></div>,
                    },
                    {
                        path: "/services",
                        element: <div className="p-8"><h1>Services Page</h1></div>,
                    },
                    {
                        path: "/orders",
                        element: <div className="p-8"><h1>Orders Page</h1></div>,
                    },
                    {
                        path: "/customers",
                        element: <div className="p-8"><h1>Customers Page</h1></div>,
                    },
                ],
            },
        ],
    },
    {
        path: "*",
        element: <div className="p-8 text-center"><h1 className="text-4xl font-bold">404 - Page Not Found</h1></div>,
    },
]);
