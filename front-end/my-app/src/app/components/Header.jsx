// components/Header.jsx
import React, { useState } from 'react';
import { Menu, X, Sun, Moon, LogIn } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import cutefrogflowerpack from '../../../public/assets/cute-frog-flower-pack.svg';

export default function Header({ theme = 'light', onThemeToggle }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Subjects', href: '/subjects' },
    { label: 'Notes | Tasks', href: '/notes-tasks' },
    { label: 'Calendar', href: '/calendar' },
    { label: 'Resources', href: '/resources' },
  ];

  return (
    <header
      className={`border-b sticky top-0 z-50 transition-colors ${
        theme === 'light' ? 'bg-white border-gray-200' : 'bg-gray-900 border-gray-700'
      }`}
    >
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16 w-full justify-between">
          {/* Logo and Navigation */}
          <div className="flex items-center justify-between gap-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <Image
                src={cutefrogflowerpack}
                alt="Cute Frog Logo"
                className="w-10 h-10 hover:scale-110 transition-transform"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`font-medium text-sm transition-colors relative group ${
                    theme === 'light' ? 'text-gray-700 hover:text-gray-900' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-500 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </nav>
          </div>

          {/* Theme Toggle, Login Button and Mobile Menu Button */}
          <div
            className={`flex items-center gap-3 border-l pl-3 ${
              theme === 'light' ? 'border-gray-200' : 'border-gray-700'
            }`}
          >
            {/* Login Button - Desktop */}
            <Link 
              href="/auth/login"
              className={`hidden md:flex items-center gap-2 px-4 py-2 text-sm rounded-lg border font-medium transition-colors ${
                theme === 'light'
                  ? 'bg-green-500 border-green-600 hover:bg-green-600 text-white'
                  : 'bg-green-600 border-green-700 hover:bg-green-700 text-white'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </Link>

            {/* Theme Toggle Button */}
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
                  <span>light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" />
                  <span>dark</span>
                </>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                theme === 'light'
                  ? 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                  : 'text-gray-300 hover:text-white hover:bg-gray-800'
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu*/}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 top-16 z-50 bg-transparent bg-opacity-50">
            <div
              className={`w-full py-4 border-t animate-slideDown ${
                theme === 'light' 
                  ? 'bg-white border-gray-200' 
                  : 'bg-gray-900 border-gray-700'
              }`}
            >
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-3 rounded-lg font-medium text-sm transition-colors mx-2 ${
                      theme === 'light'
                        ? 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                        : 'text-gray-300 hover:text-white hover:bg-gray-800'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                
                {/* Login Button - Mobile */}
                <Link 
                  href="/auth/login"
                  className={`mx-4 mt-2 py-3 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2 ${
                    theme === 'light'
                      ? 'bg-green-500 hover:bg-green-600 text-white'
                      : 'bg-green-600 hover:bg-green-700 text-white'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </Link>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}