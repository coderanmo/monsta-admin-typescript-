import { Link } from 'react-router-dom';

export default function SideBar() {
    return (
        <div className="h-screen bg-gradient-to-b from-blue-900 to-blue-800 text-white flex flex-col shadow-lg">
            <div className="p-6 bg-white/10 border-b border-white/20 text-center">
                <h2 className="text-2xl font-bold text-white m-0">My App</h2>
            </div>
            <nav className="flex-1 overflow-y-auto py-4">
                <ul className="list-none m-0 p-0">
                    <li className="my-1">
                        <Link to="/" className="flex items-center gap-3 px-6 py-3.5 text-white/90 no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/15 hover:border-blue-400 hover:text-white">
                            <span className="text-xl w-6 text-center">🏠</span>
                            <span className="text-sm font-medium">Home</span>
                        </Link>
                    </li>
                    <li className="my-1">
                        <Link to="/dashboard" className="flex items-center gap-3 px-6 py-3.5 text-white/90 no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/15 hover:border-blue-400 hover:text-white">
                            <span className="text-xl w-6 text-center">📊</span>
                            <span className="text-sm font-medium">Dashboard</span>
                        </Link>
                    </li>
                    <li className="my-1">
                        <Link to="/products" className="flex items-center gap-3 px-6 py-3.5 text-white/90 no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/15 hover:border-blue-400 hover:text-white">
                            <span className="text-xl w-6 text-center">📦</span>
                            <span className="text-sm font-medium">Products</span>
                        </Link>
                    </li>
                    <li className="my-1">
                        <Link to="/services" className="flex items-center gap-3 px-6 py-3.5 text-white/90 no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/15 hover:border-blue-400 hover:text-white">
                            <span className="text-xl w-6 text-center">🛠️</span>
                            <span className="text-sm font-medium">Services</span>
                        </Link>
                    </li>
                    <li className="my-1">
                        <Link to="/orders" className="flex items-center gap-3 px-6 py-3.5 text-white/90 no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/15 hover:border-blue-400 hover:text-white">
                            <span className="text-xl w-6 text-center">🛒</span>
                            <span className="text-sm font-medium">Orders</span>
                        </Link>
                    </li>
                    <li className="my-1">
                        <Link to="/customers" className="flex items-center gap-3 px-6 py-3.5 text-white/90 no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/15 hover:border-blue-400 hover:text-white">
                            <span className="text-xl w-6 text-center">👥</span>
                            <span className="text-sm font-medium">Customers</span>
                        </Link>
                    </li>
                    <li className="my-1">
                        <Link to="/settings" className="flex items-center gap-3 px-6 py-3.5 text-white/90 no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/15 hover:border-blue-400 hover:text-white">
                            <span className="text-xl w-6 text-center">⚙️</span>
                            <span className="text-sm font-medium">Settings</span>
                        </Link>
                    </li>
                    <li className="my-1">
                        <Link to="/logout" className="flex items-center gap-3 px-6 py-3.5 text-white/90 no-underline transition-all duration-300 border-l-4 border-transparent hover:bg-white/15 hover:border-blue-400 hover:text-white">
                            <span className="text-xl w-6 text-center">🚪</span>
                            <span className="text-sm font-medium">Logout</span>
                        </Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
}