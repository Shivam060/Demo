"use client";

import NavBar from "@/components/NavBar";
import SideBar from "@/components/SideBar";
import { useState } from "react";
import "../styles/globals.css";
import { Footer } from "@/components/Footer";

export default function RootLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    const toggleCollapse = () => {
        setSidebarCollapsed(!sidebarCollapsed);
    };

    return (
        <html lang="en">
            <body className="bg-white">
                <NavBar toggleSidebar={toggleSidebar} toggleCollapse={toggleCollapse} />
                <SideBar isOpen={sidebarOpen} collapsed={sidebarCollapsed} />

                <main
                    className={`pt-16 transition-all duration-300 ${
                        sidebarCollapsed ? "md:ml-16" : "md:ml-64"
                    } ${sidebarOpen ? "ml-0" : "ml-0"}`}
                >
                    <div className="p-6 bg-gray-100">{children}</div>
                </main>
                <footer
                    className={`transition-all duration-300
                        ${sidebarCollapsed ? "md:ml-16" : "md:ml-64"}
                    `}
                >
                    <Footer />
                </footer>
            </body>
        </html>
    );
}
