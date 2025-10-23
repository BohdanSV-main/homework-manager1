// app/admin/page.jsx
"use client";

import { useState } from "react";
import { useTheme } from "../components/ThemeProvider";
import { useAuth } from "../components/AuthContext";
import { Users, Shield, Trash2, BarChart3, BookOpen, CheckCircle, Edit } from "lucide-react";
import Link from "next/link";

export default function AdminPage() {
    const { theme } = useTheme();
    const { user } = useAuth();

    // Mock
    const [users, setUsers] = useState([
        {
            id: "1",
            name: "Богдан",
            email: "gaygod@gmail.com",
            role: "admin",
            createdAt: "2025-10-22T10:00:00.000Z"
        },
        {
            id: "2",
            name: "Хомячок",
            email: "goodguy@gmail.com",
            role: "user",
            createdAt: "2025-10-22T21:34:43.308Z"
        },
        {
            id: "3",
            name: "Гєна Цидрусні",
            email: "Hena@example.com",
            role: "user",
            createdAt: "2025-01-13T09:15:00.000Z"
        },
        {
            id: "4",
            name: "Яна Цист",
            email: "Yana@example.com",
            role: "user",
            createdAt: "2025-01-14T16:45:00.000Z"
        }
    ]);

    // Mock
    const [subjects, setSubjects] = useState([
        {
            id: "1",
            name: "Mathematics",
            description: "Big cocks and algebra",
            icon: "📐",
            color: "bg-gradient-to-br from-blue-400 to-blue-600",
            tasksCount: 12,
            owner: "Яна Цист"
        },
        {
            id: "2",
            name: "Physics",
            description: "Nuclear bombs and stuff",
            icon: "⚛️",
            color: "bg-gradient-to-br from-purple-400 to-purple-600",
            tasksCount: 8,
            owner: "Гєна Цидрусні"
        },
        {
            id: "3",
            name: "Computer Science",
            description: "Programming",
            icon: "💻",
            color: "bg-gradient-to-br from-green-400 to-green-600",
            tasksCount: 15,
            owner: "Гєна Цидрусні"
        },
        {
            id: "4",
            name: "Literature",
            description: "World literature",
            icon: "📚",
            color: "bg-gradient-to-br from-orange-400 to-orange-600",
            tasksCount: 6,
            owner: "Яна Цист"
        },
        {
            id: "5",
            name: "Chemistry",
            description: "Organic",
            icon: "🧪",
            color: "bg-gradient-to-br from-pink-400 to-pink-600",
            tasksCount: 10,
            owner: "Гєна Цидрусні"
        }
    ]);

    const stats = {
        totalUsers: users.length,
        adminUsers: users.filter(u => u.role === "admin").length,
        regularUsers: users.filter(u => u.role === "user").length,
        totalSubjects: subjects.length,
        totalTasks: subjects.reduce((sum, s) => sum + s.tasksCount, 0)
    };

    const handleRoleChange = (userId, newRole) => {
        setUsers(users.map(u => 
            u.id === userId ? { ...u, role: newRole } : u
        ));
    };

    const handleDeleteUser = (userId, userName) => {
        if (!confirm(`Are you sure you want to delete user "${userName}"?`)) {
            return;
        }
        setUsers(users.filter(u => u.id !== userId));
    };

    const handleDeleteSubject = (subjectId, subjectName) => {
        if (!confirm(`Are you sure you want to delete subject "${subjectName}"?`)) {
            return;
        }
        setSubjects(subjects.filter(s => s.id !== subjectId));
    };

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
                    Manage users, subjects and view system statistics
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
                <div className={`p-6 rounded-xl ${
                    theme === "light" ? "bg-blue-50" : "bg-blue-900/20"
                }`}>
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-blue-600 dark:text-blue-400 font-medium text-sm">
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
                        <p className="text-purple-600 dark:text-purple-400 font-medium text-sm">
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
                        <p className="text-green-600 dark:text-green-400 font-medium text-sm">
                            Subjects
                        </p>
                        <BookOpen className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                        {stats.totalSubjects}
                    </p>
                </div>

                <div className={`p-6 rounded-xl ${
                    theme === "light" ? "bg-orange-50" : "bg-orange-900/20"
                }`}>
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-orange-600 dark:text-orange-400 font-medium text-sm">
                            Total Tasks
                        </p>
                        <CheckCircle className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                    </div>
                    <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                        {stats.totalTasks}
                    </p>
                </div>

                <div className={`p-6 rounded-xl ${
                    theme === "light" ? "bg-yellow-50" : "bg-yellow-900/20"
                }`}>
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-yellow-600 dark:text-yellow-400 font-medium text-sm">
                            Avg Tasks/Subject
                        </p>
                        <BarChart3 className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                    </div>
                    <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                        {(stats.totalTasks / stats.totalSubjects).toFixed(1)}
                    </p>
                </div>
            </div>

            {/* Users Table */}
            <div className={`rounded-xl shadow-md overflow-hidden mb-8 ${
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
                                    Joined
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
                                <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                    <td className={`px-6 py-4 whitespace-nowrap ${
                                        theme === "light" ? "text-gray-900" : "text-white"
                                    }`}>
                                        <div className="flex items-center gap-2">
                                            {u.name}
                                            {u.id === "1" && (
                                                <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                                                    You
                                                </span>
                                            )}
                                        </div>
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
                                            disabled={u.id === "1"}
                                            className={`px-3 py-1 rounded-lg border text-sm font-medium ${
                                                u.role === "admin"
                                                    ? "bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-700"
                                                    : "bg-gray-100 text-gray-800 border-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600"
                                            } ${u.id === "1" ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:opacity-80"}`}
                                        >
                                            <option value="user">User</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                    </td>
                                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${
                                        theme === "light" ? "text-gray-600" : "text-gray-400"
                                    }`}>
                                        {new Date(u.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <button
                                            onClick={() => handleDeleteUser(u.id, u.name)}
                                            disabled={u.id === "1"}
                                            className={`p-2 rounded-lg transition-colors ${
                                                u.id === "1"
                                                    ? "opacity-50 cursor-not-allowed text-gray-400"
                                                    : "text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                                            }`}
                                            title={u.id === "1" ? "Cannot delete yourself" : "Delete user"}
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

            {/* Subjects Table */}
            <div className={`rounded-xl shadow-md overflow-hidden ${
                theme === "light" ? "bg-white" : "bg-gray-800"
            }`}>
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                    <h2 className={`text-xl font-bold ${
                        theme === "light" ? "text-gray-900" : "text-white"
                    }`}>
                        Subjects Management
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                    {subjects.map((subject) => (
                        <div
                            key={subject.id}
                            className={`rounded-lg border p-5 transition-all hover:shadow-lg ${
                                theme === "light"
                                    ? "bg-white border-gray-200"
                                    : "bg-gray-700 border-gray-600"
                            }`}
                        >
                            <div className="flex items-start gap-4 mb-3">
                                <div className={`w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0 ${subject.color}`}>
                                    <span className="text-3xl">{subject.icon}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className={`font-semibold text-lg mb-1 ${
                                        theme === "light" ? "text-gray-900" : "text-white"
                                    }`}>
                                        {subject.name}
                                    </h3>
                                    <p className={`text-sm ${
                                        theme === "light" ? "text-gray-600" : "text-gray-400"
                                    }`}>
                                        {subject.description}
                                    </p>
                                </div>
                            </div>

                            <div className={`flex items-center justify-between py-2 border-t ${
                                theme === "light" ? "border-gray-200" : "border-gray-600"
                            }`}>
                                <div>
                                    <p className={`text-sm ${
                                        theme === "light" ? "text-gray-600" : "text-gray-400"
                                    }`}>
                                        Owner: <span className="font-medium">{subject.owner}</span>
                                    </p>
                                    <p className={`text-sm ${
                                        theme === "light" ? "text-gray-600" : "text-gray-400"
                                    }`}>
                                        Tasks: <span className="font-medium">{subject.tasksCount}</span>
                                    </p>
                                </div>
                                <div className="flex gap-2">
                                    <Link
                                        href={`/subjects/${subject.id}`}
                                        className={`p-2 rounded-lg transition-colors ${
                                            theme === "light"
                                                ? "text-blue-600 hover:bg-blue-50"
                                                : "text-blue-400 hover:bg-blue-900/20"
                                        }`}
                                        title="View subject"
                                    >
                                        <Edit className="w-5 h-5" />
                                    </Link>
                                    <button
                                        onClick={() => handleDeleteSubject(subject.id, subject.name)}
                                        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                        title="Delete subject"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}