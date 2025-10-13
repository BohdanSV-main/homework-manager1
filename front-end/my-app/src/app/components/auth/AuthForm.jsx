// components/auth/AuthForm.jsx
"use client";

import { useState } from "react";
import { useTheme } from "../ThemeProvider";
import { useRouter } from "next/navigation";
import { authAPI, ApiError } from "../../lib/api";
import { Eye, EyeOff, Mail, Lock, User, AlertCircle } from "lucide-react";

export default function AuthForm({ mode = "login" }) {
    const { theme } = useTheme();
    const router = useRouter();
    
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    
    const isLogin = mode === "login";

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setError("");
    };

    const validateForm = () => {
        if (!formData.email || !formData.password) {
            setError("Please fill in all required fields");
            return false;
        }

        if (!isLogin && !formData.name) {
            setError("Please enter your name");
            return false;
        }

        if (!isLogin && formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return false;
        }

        if (formData.password.length < 6) {
            setError("Password must be at least 6 characters");
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;

        setLoading(true);
        setError("");

        try {
            let response;
            
            if (isLogin) {
                response = await authAPI.login({
                    email: formData.email,
                    password: formData.password,
                });
            } else {
                response = await authAPI.register({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                });
            }

            // Зберігаємо токен та користувача
            authAPI.saveAuth(response.token, response.user);
            
            // Перенаправляємо на дашборд
            router.push("/dashboard");
        } catch (err) {
            if (err instanceof ApiError) {
                setError(err.message);
            } else {
                setError("An unexpected error occurred. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const inputClasses = `w-full pl-10 pr-4 py-3 rounded-lg border focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors ${
        theme === "light"
            ? "bg-gray-50 border-gray-300 text-gray-900"
            : "bg-gray-700 border-gray-600 text-white"
    }`;

    return (
        <div>
            {/* Title */}
            <div className="mb-6">
                <h2 className={`text-3xl font-bold mb-2 ${
                    theme === "light" ? "text-gray-900" : "text-white"
                }`}>
                    {isLogin ? "Welcome Back" : "Create Account"}
                </h2>
                <p className={theme === "light" ? "text-gray-600" : "text-gray-400"}>
                    {isLogin 
                        ? "Sign in to continue to your account" 
                        : "Sign up to get started with Homework Manager"}
                </p>
            </div>

            {/* Error Message */}
            {error && (
                <div className="mb-4 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-red-500" />
                    <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name Field (только для регистрации) */}
                {!isLogin && (
                    <div>
                        <label className={`block text-sm font-medium mb-2 ${
                            theme === "light" ? "text-gray-700" : "text-gray-300"
                        }`}>
                            Full Name
                        </label>
                        <div className="relative">
                            <User className={`absolute left-3 top-3.5 w-5 h-5 ${
                                theme === "light" ? "text-gray-400" : "text-gray-500"
                            }`} />
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="John Doe"
                                className={inputClasses}
                                disabled={loading}
                            />
                        </div>
                    </div>
                )}

                {/* Email Field */}
                <div>
                    <label className={`block text-sm font-medium mb-2 ${
                        theme === "light" ? "text-gray-700" : "text-gray-300"
                    }`}>
                        Email Address
                    </label>
                    <div className="relative">
                        <Mail className={`absolute left-3 top-3.5 w-5 h-5 ${
                            theme === "light" ? "text-gray-400" : "text-gray-500"
                        }`} />
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                            className={inputClasses}
                            disabled={loading}
                        />
                    </div>
                </div>

                {/* Password Field */}
                <div>
                    <label className={`block text-sm font-medium mb-2 ${
                        theme === "light" ? "text-gray-700" : "text-gray-300"
                    }`}>
                        Password
                    </label>
                    <div className="relative">
                        <Lock className={`absolute left-3 top-3.5 w-5 h-5 ${
                            theme === "light" ? "text-gray-400" : "text-gray-500"
                        }`} />
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                            className={inputClasses}
                            disabled={loading}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-3.5"
                        >
                            {showPassword ? (
                                <EyeOff className="w-5 h-5 text-gray-400" />
                            ) : (
                                <Eye className="w-5 h-5 text-gray-400" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Confirm Password Field*/}
                {!isLogin && (
                    <div>
                        <label className={`block text-sm font-medium mb-2 ${
                            theme === "light" ? "text-gray-700" : "text-gray-300"
                        }`}>
                            Confirm Password
                        </label>
                        <div className="relative">
                            <Lock className={`absolute left-3 top-3.5 w-5 h-5 ${
                                theme === "light" ? "text-gray-400" : "text-gray-500"
                            }`} />
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="••••••••"
                                className={inputClasses}
                                disabled={loading}
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-3.5"
                            >
                                {showConfirmPassword ? (
                                    <EyeOff className="w-5 h-5 text-gray-400" />
                                ) : (
                                    <Eye className="w-5 h-5 text-gray-400" />
                                )}
                            </button>
                        </div>
                    </div>
                )}

                {/* Forgot Password*/}
                {isLogin && (
                    <div className="flex items-center justify-end">
                        <a
                            href="/auth/forgot-password"
                            className="text-sm text-green-500 hover:text-green-600"
                        >
                            Forgot password?
                        </a>
                    </div>
                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 px-4 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all disabled:cursor-not-allowed"
                >
                    {loading ? "Loading..." : isLogin ? "Sign In" : "Create Account"}
                </button>
            </form>

            {/* Switch Mode */}
            <div className={`mt-6 text-center text-sm ${
                theme === "light" ? "text-gray-600" : "text-gray-400"
            }`}>
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <a
                    href={isLogin ? "/auth/register" : "/auth/login"}
                    className="font-semibold text-green-500 hover:text-green-600"
                >
                    {isLogin ? "Sign Up" : "Sign In"}
                </a>
            </div>
        </div>
    );
}