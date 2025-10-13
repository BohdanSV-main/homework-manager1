// app/layout.js
import ThemeProvider from "./components/ThemeProvider";
import LayoutContent from "./components/LayoutContent";
import "./globals.css";

export const metadata = {
    title: "Homework Manager",
    description: "Manage your tasks and homework efficiently",
};

export default function RootLayout({ children }) {
    return (
        <html lang="uk">
            <body>
                <ThemeProvider>
                    <LayoutContent>{children}</LayoutContent>
                </ThemeProvider>
            </body>
        </html>
    );
}
