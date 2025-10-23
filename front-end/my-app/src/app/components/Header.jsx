// components/Header.jsx
"use client";

import React, { useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import cutefrogflowerpack from '../../../public/assets/cute-frog-flower-pack.svg'
import { useAuth } from './AuthContext';
import UserMenu from './auth/UserMenu';

export default function Header({ theme, onThemeToggle }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { user } = useAuth();

    const navLinks = [
        { label: 'Subjects', href: '/subjects' },
        { label: 'Notes | Tasks', href: '/notes-tasks' },
        { label: 'Calendar', href: '/calendar' },
        { label: 'Resources', href: '/resources' },
    ];

    return (
        <header className={`border-b sticky top-0 z-50 transition-colors ${
            theme === 'light' 
                ? 'bg-white border-gray-200' 
                : 'bg-gray-900 border-gray-700'
        }`}>
            {/* Решта коду залишається без змін */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center h-16 w-full justify-between">
                    {/* Logo and Navigation */}
                    <div className="flex items-center justify-between gap-20">
                        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
                            <Image
                                src={cutefrogflowerpack}
                                alt="Cute Frog Logo"
                                className="w-10 h-10 hover:scale-110 transition-transform"
                            />
                        </Link>

                        <nav className="hidden md:flex gap-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`font-medium text-sm transition-colors relative group ${
                                        theme === 'light'
                                            ? 'text-gray-700 hover:text-gray-900'
                                            : 'text-gray-300 hover:text-white'
                                    }`}
                                >
                                    {link.label}
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-500 group-hover:w-full transition-all duration-300" />
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Right Side */}
                    <div className={`flex items-center gap-3 border-l pl-3 ${
                        theme === 'light' ? 'border-gray-200' : 'border-gray-700'
                    }`}>
                        {user ? (
                            <UserMenu />
                        ) : (
                            <div className="hidden md:flex items-center gap-2">
                                <Link
                                    href="/auth/login"
                                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                                        theme === 'light'
                                            ? 'text-gray-700 hover:bg-gray-100'
                                            : 'text-gray-300 hover:bg-gray-700'
                                    }`}
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href="/auth/register"
                                    className="px-4 py-2 text-sm font-medium bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}

                        {/* Theme Toggle */}
                        <button
                            onClick={onThemeToggle}
                            className={`px-4 py-2 text-sm rounded-lg border font-medium transition-colors flex items-center gap-2 ${
                                theme === 'light'
                                    ? 'bg-white border-gray-300 hover:bg-gray-100 text-gray-700'
                                    : 'bg-gray-800 border-gray-600 hover:bg-gray-700 text-white'
                            }`}
                            aria-label="Toggle theme"
                        >
                            {theme === 'light' ? (
                                <>
                                    <Sun className="w-4 h-4" />
                                    <span className="hidden sm:inline">light</span>
                                </>
                            ) : (
                                <>
                                    <Moon className="w-4 h-4" />
                                    <span className="hidden sm:inline">dark</span>
                                </>
                            )}
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`md:hidden p-2 rounded-lg transition-colors ${
                                theme === 'light'
                                    ? 'text-gray-700 hover:bg-gray-100'
                                    : 'text-gray-300 hover:bg-gray-800'
                            }`}
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className={`md:hidden py-4 border-t animate-slideDown ${
                        theme === 'light' ? 'border-gray-200' : 'border-gray-700'
                    }`}>
                        <nav className="flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`px-4 py-3 rounded-lg font-medium text-sm transition-colors ${
                                        theme === 'light'
                                            ? 'text-gray-700 hover:bg-gray-50'
                                            : 'text-gray-300 hover:bg-gray-800'
                                    }`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            
                            {!user && (
                                <>
                                    <div className={`border-t my-2 ${
                                        theme === 'light' ? 'border-gray-200' : 'border-gray-700'
                                    }`} />
                                    <Link
                                        href="/auth/login"
                                        className={`px-4 py-3 rounded-lg font-medium text-sm ${
                                            theme === 'light' ? 'text-gray-700 hover:bg-gray-50' : 'text-gray-300 hover:bg-gray-800'
                                        }`}
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        href="/auth/register"
                                        className="px-4 py-3 bg-green-500 text-white rounded-lg font-medium text-sm text-center"
                                    >
                                        Sign Up
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}