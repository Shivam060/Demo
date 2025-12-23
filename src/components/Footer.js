"use client";

import React from "react";
import { Facebook, Twitter, Github, Dribbble } from "lucide-react";

export const Footer = () => {
    return (
        <>
            <footer className="border-t border-gray-200 bg-white">
                <div className="px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-sm text-gray-800">© 2025 Demo, LTD. All rights reserved.</p>

                    <div className="flex items-center gap-5 text-gray-500">
                        <a href="#" className="hover:text-gray-800 transition">
                            <Facebook size={18} />
                        </a>
                        <a href="#" className="hover:text-gray-800 transition">
                            <Twitter size={18} />
                        </a>
                        <a href="#" className="hover:text-gray-800 transition">
                            <Github size={18} />
                        </a>
                        <a href="#" className="hover:text-gray-800 transition">
                            <Dribbble size={18} />
                        </a>
                    </div>
                </div>
            </footer>
        </>
    );
};
