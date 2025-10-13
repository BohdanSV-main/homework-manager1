// app/auth/register/page.jsx
"use client";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthForm from "../../components/auth/AuthForm";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authAPI } from "../../lib/api";

export default function RegisterPage() {
    const router = useRouter();

    useEffect(() => {
        // Якщо користувач вже авторизований - перенаправляємо на дашборд
        if (authAPI.isAuthenticated()) {
            router.push("/dashboard");
        }
    }, [router]);

    return (
        <AuthLayout>
            <AuthForm mode="register" />
        </AuthLayout>
    );
}