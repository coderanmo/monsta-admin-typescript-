import { useState } from "react"
import Footer from "@/common/Footer"
import Header from "@/common/Header"
import Sidebar from "@/common/SideBar"
import DeviceIndicator from "@/common/DeviceIndicator"

import { Outlet } from "react-router-dom"

export const Layout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    const handleLogout = () => {
        window.location.href = "/"
    }

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen)
    }

    const closeSidebar = () => {
        setIsSidebarOpen(false)
    }

    return (
        <>
            <div className="lg:grid lg:grid-cols-[20%_auto]">
                {/* Sidebar - responsive with overlay on mobile/tablet */}
                <div
                    className={`
                        fixed lg:sticky top-0 left-0 h-screen overflow-y-auto bg-white z-[9998]
                        transition-transform duration-300 ease-in-out
                        w-[280px] lg:w-full
                        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                    `}
                >
                    <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
                </div>

                {/* Backdrop overlay for mobile/tablet */}
                {isSidebarOpen && (
                    <div
                        className="fixed inset-0 bg-black/50 z-[9997] lg:hidden"
                        onClick={closeSidebar}
                    />
                )}

                {/* Main Content */}
                <div className="w-full">
                    <Header userName={"hello"} onLogout={handleLogout} toggleSidebar={toggleSidebar} />
                    <Outlet />
                    <Footer />
                </div>
            </div>

            {/* Device Indicator */}
            <DeviceIndicator />
        </>
    )
}   