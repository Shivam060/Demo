"use client";

import React from "react";
import Image from "next/image";
import { Menu, Search, Bell } from "lucide-react";

const NavBar = ({ toggleSidebar, toggleCollapse }) => {
    const handleMenuClick = () => {
        if (window.innerWidth < 768) {
            toggleSidebar();
        } else {
            toggleCollapse();
        }
    };

    return (
        <header className="w-full h-16 bg-white border-b flex items-center px-4 justify-between fixed top-0 left-0 z-50">
            <div className="flex items-center gap-4">
                <Image src="/img/demo-logo.webp" alt="Logo" width={120} height={120} />
                <button onClick={handleMenuClick} className="p-2 rounded-md hover:bg-gray-100">
                    <Menu className="w-5 h-5 text-gray-600" />
                </button>

                <div className="relative hidden sm:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search"
                        className="pl-10 pr-4 py-2 w-64 rounded-full border border-gray-200 text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="p-2 rounded-full hover:bg-gray-100">
                    <Bell className="w-5 h-5 text-gray-600" />
                </button>

                <div className="w-8 h-8 rounded-full overflow-hidden border">
                    <Image src="/img/profile-avatar.webp" alt="User" width={32} height={32} />
                </div>
            </div>
        </header>
    );
};

export default NavBar;
