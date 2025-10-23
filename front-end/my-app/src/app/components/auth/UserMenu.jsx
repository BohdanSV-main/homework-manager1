// components/auth/UserMenu.jsx
"use client";

import { useState, useRef, useEffect } from "react";
import { useTheme } from "../ThemeProvider";
import { useAuth } from "../AuthContext";
import Link from "next/link";
import { User, LogOut, Settings, ChevronDown, Shield } from "lucide-react";

export default function UserMenu() {
    const { theme } = useTheme();
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    if (!user) return null;

    const getInitials = (name) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();
    };

    return (
        <div className="relative" ref={menuRef}>
            {/* User Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                    theme === "light"
                        ? "hover:bg-gray-100"
                        : "hover:bg-gray-700"
                }`}
            >
                {/* Avatar */}
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-semibold text-sm">
                    {getInitials(user.name)}
                </div>
                
                {/* User Name (hidden on mobile) */}
                <span className={`hidden md:block font-medium text-sm ${
                    theme === "light" ? "text-gray-700" : "text-gray-300"
                }`}>
                    {user.name}
                </span>

                {/* Dropdown Icon */}
                <ChevronDown className={`w-4 h-4 transition-transform ${
                    isOpen ? "rotate-180" : ""
                } ${theme === "light" ? "text-gray-500" : "text-gray-400"}`} />
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className={`absolute right-0 mt-2 w-56 rounded-lg shadow-lg border overflow-hidden z-50 ${
                    theme === "light"
                        ? "bg-white border-gray-200"
                        : "bg-gray-800 border-gray-700"
                }`}>
                    {/* User Info */}
                    <div className={`px-4 py-3 border-b ${
                        theme === "light" ? "border-gray-200" : "border-gray-700"
                    }`}>
                        <p className={`font-medium ${
                            theme === "light" ? "text-gray-900" : "text-white"
                        }`}>
                            {user.name}
                        </p>
                        <p className={`text-sm ${
                            theme === "light" ? "text-gray-500" : "text-gray-400"
                        }`}>
                            {user.email}
                        </p>
                    </div>

{/* Menu Items */}
<div className="py-1">
    {/* Admin Panel Link */}
    {user.role === "admin" && (
        <>
            <Link
                href="/admin"
                className={`flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                    theme === "light"
                        ? "text-purple-700 hover:bg-purple-50"
                        : "text-purple-400 hover:bg-purple-900/20"
                }`}
                onClick={() => setIsOpen(false)}
            >
                <Shield className="w-4 h-4" />
                Admin Panel
            </Link>
            <div className={`border-t my-1 ${
                theme === "light" ? "border-gray-200" : "border-gray-700"
            }`} />
        </>
    )}

    <Link
        href="/profile"
        className={`flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
            theme === "light"
                ? "text-gray-700 hover:bg-gray-100"
                : "text-gray-300 hover:bg-gray-700"
        }`}
        onClick={() => setIsOpen(false)}
    >
        <User className="w-4 h-4" />
        Profile
    </Link>

                        <Link
                            href="/settings"
                            className={`flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                                theme === "light"
                                    ? "text-gray-700 hover:bg-gray-100"
                                    : "text-gray-300 hover:bg-gray-700"
                            }`}
                            onClick={() => setIsOpen(false)}
                        >
                            <Settings className="w-4 h-4" />
                            Settings
                        </Link>

                        <div className={`border-t my-1 ${
                            theme === "light" ? "border-gray-200" : "border-gray-700"
                        }`} />

                        <button
                            onClick={logout}
                            className={`w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors`}
                        >
                            <LogOut className="w-4 h-4" />
                            Sign Out
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}