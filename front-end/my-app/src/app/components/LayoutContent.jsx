// app/components/LayoutContent.jsx
"use client";

import Header from "./Header";
import Footer from "./Footer";
import { useTheme } from "./ThemeProvider";

export default function LayoutContent({ children }) {
    const { theme, toggleTheme } = useTheme();

    return (
        <>
            <Header theme={theme} onThemeToggle={toggleTheme} />
            <main
                className={`flex-1 ${
                    theme === "light" ? "text-gray-900" : "text-gray-100"
                }`}
            >
                {children}
            </main>
            <Footer theme={theme} />
        </>
    );
}