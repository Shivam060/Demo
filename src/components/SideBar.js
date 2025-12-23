"use client";

import { useState } from "react";
import {
    LayoutDashboard,
    FileText,
    ShoppingBag,
    MessageSquare,
    Lock,
    BookOpen,
    Layers,
    HelpCircle,
    ChevronDown,
} from "lucide-react";

const SideBar = ({ isOpen, collapsed }) => {
    const [openMenu, setOpenMenu] = useState(null);

    const toggleMenu = (menu) => {
        if (openMenu === menu) {
            setOpenMenu(null);
        } else {
            setOpenMenu(menu);
        }
    };

    return (
        <aside
            className={`fixed top-16 left-0 h-[calc(100vh-64px)] bg-white border-r transition-all duration-300 z-40
            ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
            ${collapsed ? "w-16" : "w-64"}`}
        >
            <nav className={`p-4 space-y-2 text-sm ${collapsed ? "flex flex-col items-center" : ""}`}>
                <div
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg bg-blue-50 text-blue-600 font-medium ${collapsed ? "justify-center" : ""}`}
                >
                    <LayoutDashboard className="w-4 h-4" />
                    {!collapsed && <span>Overview</span>}
                </div>

                <div
                    onClick={() => toggleMenu("pages")}
                    className={`flex items-center rounded-lg hover:bg-gray-100 text-gray-600 cursor-pointer ${collapsed ? "justify-center px-3 py-2" : "justify-between px-3 py-2 w-full"}`}
                >
                    <div className="flex items-center gap-3">
                        <FileText className="w-4 h-4" />
                        {!collapsed && <span>Pages</span>}
                    </div>
                    {!collapsed && <ChevronDown className="w-4 h-4" />}
                </div>

                <div
                    onClick={() => toggleMenu("sales")}
                    className={`flex items-center rounded-lg hover:bg-gray-100 text-gray-600 cursor-pointer ${collapsed ? "justify-center px-3 py-2" : "justify-between px-3 py-2 w-full"}`}
                >
                    <div className="flex items-center gap-3">
                        <ShoppingBag className="w-4 h-4" />
                        {!collapsed && <span>Sales</span>}
                    </div>
                    {!collapsed && <ChevronDown className="w-4 h-4" />}
                </div>

                <div
                    className={`flex items-center rounded-lg hover:bg-gray-100 text-gray-600 ${collapsed ? "justify-center px-3 py-2" : "justify-between px-3 py-2"}`}
                >
                    <div className="flex items-center gap-3">
                        <MessageSquare className="w-4 h-4" />
                        {!collapsed && <span>Messages</span>}
                    </div>
                    {!collapsed && <div className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">1</div>}
                </div>

                <div
                    onClick={() => toggleMenu("auth")}
                    className={`flex items-center rounded-lg hover:bg-gray-100 text-gray-600 cursor-pointer ${collapsed ? "justify-center px-3 py-2" : "justify-between px-3 py-2 w-full"}`}
                >
                    <div className="flex items-center gap-3">
                        <Lock className="w-4 h-4" />
                        {!collapsed && <span>Authentication</span>}
                    </div>
                    {!collapsed && <ChevronDown className="w-4 h-4" />}
                </div>

                {!collapsed && <hr className="my-3" />}
                {collapsed && <div className="my-3"></div>}

                <div
                    className={`flex items-center gap-3 rounded-lg hover:bg-gray-100 text-gray-600 ${collapsed ? "justify-center px-3 py-2" : "px-3 py-2"}`}
                >
                    <BookOpen className="w-4 h-4" />
                    {!collapsed && <span>Docs</span>}
                </div>

                <div
                    className={`flex items-center gap-3 rounded-lg hover:bg-gray-100 text-gray-600 ${collapsed ? "justify-center px-3 py-2" : "px-3 py-2"}`}
                >
                    <Layers className="w-4 h-4" />
                    {!collapsed && <span>Components</span>}
                </div>

                <div
                    className={`flex items-center gap-3 rounded-lg hover:bg-gray-100 text-gray-600 ${collapsed ? "justify-center px-3 py-2" : "px-3 py-2"}`}
                >
                    <HelpCircle className="w-4 h-4" />
                    {!collapsed && <span>Help</span>}
                </div>
            </nav>
        </aside>
    );
};

export default SideBar;
