import { HiMenuAlt3 } from "react-icons/hi"

interface HeaderProps {
    userName: string;
    onLogout: () => void;
    toggleSidebar?: () => void;
}

const Header = ({ userName, onLogout, toggleSidebar }: HeaderProps) => {
    return (
        <header className="max-w-full shadow-xl bg-white sticky top-0 z-[9999]">
            <div className="max-w-7xl mx-auto px-3 py-2 sm:px-4 sm:py-3 flex items-center justify-between gap-3">

                {/* Hamburger Menu - Only visible on mobile/tablet */}
                {toggleSidebar && (
                    <button
                        onClick={toggleSidebar}
                        className="lg:hidden text-2xl text-gray-700 hover:text-blue-500 transition-colors"
                        aria-label="Toggle sidebar"
                    >
                        <HiMenuAlt3 />
                    </button>
                )}

                {/* App Title - Responsive sizing */}
                <h1 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold">
                    MyApp
                </h1>

                {/* User Info & Logout */}
                <div className="flex items-center gap-2 sm:gap-4">

                    <span className="text-xs sm:text-sm md:text-base">
                        Hi, {userName}
                    </span>

                    <button
                        onClick={onLogout}
                        className="bg-red-500 hover:bg-red-600 px-2 py-1 sm:px-4 sm:py-1.5 rounded text-xs sm:text-sm transition text-white"
                    >
                        Logout
                    </button>

                </div>

            </div>
        </header>
    );
};

export default Header;
