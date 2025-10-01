"use client";

import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./globals.css";

export default function RootLayout({ children }) {
    const [theme, setTheme] = useState("light");

    const handleThemeToggle = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    return (
        <html lang="uk">
            <body className={theme === "dark" ? "dark" : ""}>
                <div
                    className={`min-h-screen flex flex-col transition-colors ${
                        theme === "light" ? "bg-gray-50" : "bg-gray-900"
                    }`}
                >
                    <Header theme={theme} onThemeToggle={handleThemeToggle} />

                    <main
                        className={`flex-1 ${
                            theme === "light"
                                ? "text-gray-900"
                                : "text-gray-100"
                        }`}
                    >
                        {children}
                    </main>

                    <Footer theme={theme} />
                </div>
            </body>
        </html>
    );
}
