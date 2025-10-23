// components/auth/AuthLayout.jsx
"use client";

import { useTheme } from "../ThemeProvider";
import Link from "next/link";
import Image from "next/image";
import cutefrogflowerpack from "../../../../public/assets/cute-frog-flower-pack.svg";
export default function AuthLayout({ children }) {
    const { theme } = useTheme();

    return (
        <div className={`min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 ${theme === "light" ? "bg-gray-100" : "bg-gray-900"}`}>
            <div className="max-w-md w-full space-y-8">
                {/* Logo */}
                <div className="text-center">
                    <Link href="/" className="inline-flex items-center justify-center gap-3 mb-6">
                        <Image
                            src={cutefrogflowerpack}
                            alt="Homework Manager Logo"
                            className="w-12 h-12"
                        />
                        <span className={`text-2xl font-bold ${
                            theme === "light" ? "text-gray-900" : "text-white"
                        }`}>
                            Homework Manager
                        </span>
                    </Link>
                </div>

                {/* Auth Form Card */}
                <div className={`rounded-2xl shadow-xl p-8 ${
                    theme === "light"
                        ? "bg-white border border-gray-200"
                        : "bg-gray-800 border border-gray-700"
                }`}>
                    {children}
                </div>

                {/* Back to Home */}
                <div className="text-center">
                    <Link
                        href="/"
                        className={`text-sm hover:underline ${
                            theme === "light"
                                ? "text-gray-600 hover:text-gray-900"
                                : "text-gray-400 hover:text-white"
                        }`}
                    >
                        ← Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}