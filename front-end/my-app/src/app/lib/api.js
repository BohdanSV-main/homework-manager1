// lib/api.js

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

class ApiError extends Error {
    constructor(message, status) {
        super(message);
        this.status = status;
    }
}

async function handleResponse(response) {
    const data = await response.json();

    if (!response.ok) {
        throw new ApiError(
            data.error || data.message || "Something went wrong",
            response.status
        );
    }

    return data;
}

// Auth API
export const authAPI = {
    async register(userData) {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
        });

        return handleResponse(response);
    },

    async login(credentials) {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(credentials),
        });

        return handleResponse(response);
    },

    async logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
    },

    async verifyToken() {
        const token = localStorage.getItem("token");

        if (!token) {
            throw new ApiError("No token found", 401);
        }

        const response = await fetch(`${API_URL}/auth/verify`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return handleResponse(response);
    },

    getCurrentUser() {
        const user = localStorage.getItem("user");
        return user ? JSON.parse(user) : null;
    },

    saveAuth(token, user) {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
    },

    isAuthenticated() {
        return !!localStorage.getItem("token");
    },
};

export const subjectsAPI = {
    async getAll() {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/subjects`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return handleResponse(response);
    },

    async getById(id) {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/subjects/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return handleResponse(response);
    },

    async create(subjectData) {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/subjects`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(subjectData),
        });

        return handleResponse(response);
    },

    async update(id, subjectData) {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/subjects/${id}`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(subjectData),
        });

        return handleResponse(response);
    },

    async delete(id) {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/subjects/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return handleResponse(response);
    },
};

// Tasks API
export const tasksAPI = {
    async getAll(subjectId = null) {
        const token = localStorage.getItem("token");
        const url = subjectId
            ? `${API_URL}/tasks?subject=${subjectId}`
            : `${API_URL}/tasks`;

        const response = await fetch(url, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return handleResponse(response);
    },

    async getById(id) {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/tasks/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return handleResponse(response);
    },

    async create(taskData) {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/tasks`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(taskData),
        });

        return handleResponse(response);
    },

    async update(id, taskData) {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/tasks/${id}`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(taskData),
        });

        return handleResponse(response);
    },

    async delete(id) {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/tasks/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return handleResponse(response);
    },
};

export const adminAPI = {
    async getAllUsers() {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/admin/users`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return handleResponse(response);
    },

    async updateUserRole(userId, role) {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/admin/users/${userId}/role`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ role }),
        });

        return handleResponse(response);
    },

    async deleteUser(userId) {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/admin/users/${userId}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return handleResponse(response);
    },

    async getStats() {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/admin/stats`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return handleResponse(response);
    },
};

export { ApiError };
