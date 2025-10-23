// components/AuthContext.jsx
"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { authAPI } from "../lib/api";

const AuthContext = createContext();

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            if (authAPI.isAuthenticated()) {
                const currentUser = authAPI.getCurrentUser();
                setUser(currentUser);
            }
        } catch (error) {
            console.error("Auth check error:", error);
            authAPI.logout();
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const login = (token, userData) => {
        authAPI.saveAuth(token, userData);
        setUser(userData);
    };

    const logout = () => {
        authAPI.logout();
        setUser(null);
        window.location.href = "/";
    };

    const updateUser = (userData) => {
        setUser(userData);
        const token = localStorage.getItem("token");
        if (token) {
            authAPI.saveAuth(token, userData);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, updateUser, checkAuth }}>
            {children}
        </AuthContext.Provider>
    );
}