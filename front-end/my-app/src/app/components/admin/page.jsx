// app/admin/page.jsx
"use client";

import { useState, useEffect } from "react";
import { useTheme } from "../components/ThemeProvider";
import { useAuth } from "../components/AuthContext";
import { adminAPI } from "../lib/api";
import AdminRoute from "../components/AdminRoute";
import { Users, Shield, Trash2, BarChart3 } from "lucide-react";

function AdminDashboard() {
    const { theme } = useTheme();
    const { user } = useAuth();
    const [users, setUsers] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const [usersData, statsData] = await Promise.all([
                adminAPI.getAllUsers(),
                adminAPI.getStats(),
            ]);
            setUsers(usersData.data || []);
            setStats(statsData.data || {});
        } catch (error) {
            console.error("Error loading admin data:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleRoleChange = async (userId, newRole) => {
        try {
            await adminAPI.updateUserRole(userId, newRole);
            loadData();
        } catch (error) {
            console.error("Error updating role:", error);
            alert("Failed to update role");
        }
    };

    const handleDeleteUser = async (userId, userName) => {
        if (!confirm(`Are you sure you want to delete user "${userName}"?`)) {
            return;
        }

        try {
            await adminAPI.deleteUser(userId);
            loadData();
        } catch (error) {
            console.error("Error deleting user:", error);
            alert("Failed to delete user");
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className={theme === "light" ? "text-gray-600" : "text-gray-400"}>
                        Loading admin panel...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <div className="mb-8">
                <h1 className={`text-4xl font-bold mb-2 ${
                    theme === "light" ? "text-gray-900" : "text-white"
                }`}>
                    Admin Panel
                </h1>
                <p className={theme === "light" ? "text-gray-600" : "text-gray-400"}>
                    Manage users and view system statistics
                </p>
            </div>

            {/* Stats Cards */}
            {stats && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className={`p-6 rounded-xl ${
                        theme === "light" ? "bg-blue-50" : "bg-blue-900/20"
                    }`}>
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-blue-600 dark:text-blue-400 font-medium">
                                Total Users
                            </p>
                            <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                            {stats.totalUsers}
                        </p>
                    </div>

                    <div className={`p-6 rounded-xl ${
                        theme === "light" ? "bg-purple-50" : "bg-purple-900/20"
                    }`}>
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-purple-600 dark:text-purple-400 font-medium">
                                Admin Users
                            </p>
                            <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                        </div>
                        <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                            {stats.adminUsers}
                        </p>
                    </div>

                    <div className={`p-6 rounded-xl ${
                        theme === "light" ? "bg-green-50" : "bg-green-900/20"
                    }`}>
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-green-600 dark:text-green-400 font-medium">
                                Total Subjects
                            </p>
                            <BarChart3 className="w-5 h-5 text-green-600 dark:text-green-400" />
                        </div>
                        <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                            {stats.totalSubjects}
                        </p>
                    </div>

                    <div className={`p-6 rounded-xl ${
                        theme === "light" ? "bg-orange-50" : "bg-orange-900/20"
                    }`}>
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-orange-600 dark:text-orange-400 font-medium">
                                Total Tasks
                            </p>
                            <BarChart3 className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                        </div>
                        <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                            {stats.totalTasks}
                        </p>
                    </div>
                </div>
            )}

            {/* Users Table */}
            <div className={`rounded-xl shadow-md overflow-hidden ${
                theme === "light" ? "bg-white" : "bg-gray-800"
            }`}>
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                    <h2 className={`text-xl font-bold ${
                        theme === "light" ? "text-gray-900" : "text-white"
                    }`}>
                        Users Management
                    </h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className={theme === "light" ? "bg-gray-50" : "bg-gray-900"}>
                            <tr>
                                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                                    theme === "light" ? "text-gray-700" : "text-gray-300"
                                }`}>
                                    Name
                                </th>
                                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                                    theme === "light" ? "text-gray-700" : "text-gray-300"
                                }`}>
                                    Email
                                </th>
                                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                                    theme === "light" ? "text-gray-700" : "text-gray-300"
                                }`}>
                                    Role
                                </th>
                                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                                    theme === "light" ? "text-gray-700" : "text-gray-300"
                                }`}>
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {users.map((u) => (
                                <tr key={u.id}>
                                    <td className={`px-6 py-4 whitespace-nowrap ${
                                        theme === "light" ? "text-gray-900" : "text-white"
                                    }`}>
                                        {u.name}
                                        {u.id === user?.id && (
                                            <span className="ml-2 px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                                                You
                                            </span>
                                        )}
                                    </td>
                                    <td className={`px-6 py-4 whitespace-nowrap ${
                                        theme === "light" ? "text-gray-600" : "text-gray-400"
                                    }`}>
                                        {u.email}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <select
                                            value={u.role}
                                            onChange={(e) => handleRoleChange(u.id, e.target.value)}
                                            disabled={u.id === user?.id}
                                            className={`px-3 py-1 rounded-lg border ${
                                                u.role === "admin"
                                                    ? "bg-purple-100 text-purple-800 border-purple-300"
                                                    : "bg-gray-100 text-gray-800 border-gray-300"
                                            } ${u.id === user?.id ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                                        >
                                            <option value="user">User</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <button
                                            onClick={() => handleDeleteUser(u.id, u.name)}
                                            disabled={u.id === user?.id}
                                            className={`p-2 rounded-lg transition-colors ${
                                                u.id === user?.id
                                                    ? "opacity-50 cursor-not-allowed text-gray-400"
                                                    : "text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                                            }`}
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default function AdminPage() {
    return (
        <AdminRoute>
            <AdminDashboard />
        </AdminRoute>
    );
}