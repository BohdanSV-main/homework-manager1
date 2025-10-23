// app/not-found.jsx
"use client";

import Link from "next/link";
import { Home, FileQuestion } from "lucide-react";
import { useTheme } from "./components/ThemeProvider";

export default function NotFound() {
    const { theme } = useTheme();

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="max-w-2xl w-full text-center">
                {/* 404 Icon */}
                <div className="mb-8 flex justify-center">
                    <div className="relative">
                        <FileQuestion
                            className="w-32 h-32 text-gray-300 dark:text-gray-700"
                            strokeWidth={1.5}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-6xl font-bold text-gray-400 dark:text-gray-600">
                                404
                            </span>
                        </div>
                    </div>
                </div>

                {/* Title */}
                <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${
                    theme === "light" ? "text-gray-900" : "text-white"
                }`}>
                    Page Not Found
                </h1>

                {/* Description */}
                <p className={`text-lg mb-8 max-w-md mx-auto ${
                    theme === "light" ? "text-gray-600" : "text-gray-400"
                }`}>
                    Sorry, we couldn't find the page you're looking for. Perhaps
                    it has been deleted or you entered the wrong address.
                </p>

                {/* Home Button */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors font-medium shadow-md hover:shadow-lg"
                    >
                        <Home className="w-5 h-5" />
                        Home Page
                    </Link>
                </div>

                {/* Popular Links */}
                <div className={`mt-12 pt-8 border-t ${
                    theme === "light" ? "border-gray-200" : "border-gray-700"
                }`}>
                    <p className={`text-sm mb-4 ${
                        theme === "light" ? "text-gray-500" : "text-gray-400"
                    }`}>
                        Or try these popular pages:
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center">
                        <Link
                            href="/subjects"
                            className={`px-4 py-2 text-sm rounded-lg border transition-colors ${
                                theme === "light"
                                    ? "text-gray-700 bg-white border-gray-200 hover:border-gray-300"
                                    : "text-gray-300 bg-gray-800 border-gray-700 hover:border-gray-600"
                            }`}
                        >
                            Subjects
                        </Link>
                        <Link
                            href="/notes-tasks"
                            className={`px-4 py-2 text-sm rounded-lg border transition-colors ${
                                theme === "light"
                                    ? "text-gray-700 bg-white border-gray-200 hover:border-gray-300"
                                    : "text-gray-300 bg-gray-800 border-gray-700 hover:border-gray-600"
                            }`}
                        >
                            Notes | Tasks
                        </Link>
                        <Link
                            href="/calendar"
                            className={`px-4 py-2 text-sm rounded-lg border transition-colors ${
                                theme === "light"
                                    ? "text-gray-700 bg-white border-gray-200 hover:border-gray-300"
                                    : "text-gray-300 bg-gray-800 border-gray-700 hover:border-gray-600"
                            }`}
                        >
                            Calendar
                        </Link>
                        <Link
                            href="/resources"
                            className={`px-4 py-2 text-sm rounded-lg border transition-colors ${
                                theme === "light"
                                    ? "text-gray-700 bg-white border-gray-200 hover:border-gray-300"
                                    : "text-gray-300 bg-gray-800 border-gray-700 hover:border-gray-600"
                            }`}
                        >
                            Resources
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}