// components/Footer.jsx
import React from 'react';
import { Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import cutefrogflowerpack from '../../../public/assets/cute-frog-flower-pack.svg';

export default function Footer({ theme = 'light' }) {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        product: [
            { label: 'Features', href: '/features' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'Documentation', href: '/docs' },
        ],
        company: [
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
            { label: 'Careers', href: '/careers' },
        ]
    };

    const socialLinks = [
        { icon: Github, href: 'https://github.com/BohdanSV-main', label: 'GitHub' },
        { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
        { icon: Linkedin, href: 'https://www.linkedin.com/in/bohdan-syniachenko', label: 'LinkedIn' },
        { icon: Mail, href: 'mailto:bohdansyniachenko@gmail.com', label: 'Email' },
    ];

    return (
        <footer className={`border-t mt-auto transition-colors ${
            theme === 'light' 
                ? 'bg-white border-gray-200' 
                : 'bg-gray-900 border-gray-800'
        }`}>
            <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 mb-8">
                    {/* Brand Column */}
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <Image
                                src={cutefrogflowerpack}
                                alt="Logo"
                                className="w-8 h-8 hover:scale-110 transition-transform"
                            />
                            <span className={`font-bold text-lg ${
                                theme === 'light' ? 'text-gray-900' : 'text-white'
                            }`}>
                                Homework Manager
                            </span>
                        </Link>
                        <p className={`text-sm mb-4 ${
                            theme === 'light' ? 'text-gray-600' : 'text-gray-400'
                        }`}>
                            Manage your tasks and HWs efficiently and never miss a deadline.
                        </p>
                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`p-2 rounded-lg transition-colors ${
                                            theme === 'light'
                                                ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                                                : 'text-gray-400 hover:text-white hover:bg-gray-800'
                                        }`}
                                        aria-label={social.label}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h3 className={`font-semibold mb-4 ${
                            theme === 'light' ? 'text-gray-900' : 'text-white'
                        }`}>
                            Product
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.product.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`text-sm transition-colors ${
                                            theme === 'light'
                                                ? 'text-gray-600 hover:text-gray-900'
                                                : 'text-gray-400 hover:text-white'
                                        }`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h3 className={`font-semibold mb-4 ${
                            theme === 'light' ? 'text-gray-900' : 'text-white'
                        }`}>
                            Company
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`text-sm transition-colors ${
                                            theme === 'light'
                                                ? 'text-gray-600 hover:text-gray-900'
                                                : 'text-gray-400 hover:text-white'
                                        }`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={`pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4 ${
                    theme === 'light' ? 'border-gray-200' : 'border-gray-800'
                }`}>
                    <p className={`text-sm ${
                        theme === 'light' ? 'text-gray-600' : 'text-gray-400'
                    }`}>
                        © {currentYear} Homework Manager. All rights reserved.
                    </p>
                    <p className={`text-sm flex items-center gap-1 ${
                        theme === 'light' ? 'text-gray-600' : 'text-gray-400'
                    }`}>
                        Design made with <Heart className="w-4 h-4 text-red-500 fill-current" /> by kurkumka
                    </p>
                </div>
            </div>
        </footer>
    );
}