import FeatureCard from "./FeatureCard";
import { Navigation, Laptop, Calendar, Instagram, Monitor, Cog } from "lucide-react";
import { useTheme } from "../ThemeProvider";


export default function Features() {
    const { theme } = useTheme();

    return (
        <section className={`py-12 px-6 ${
                    theme === "light"
                        ? "bg-white border border-gray-100"
                        : "bg-gray-900 border border-gray-900"
                }`}>
            <h2 className="text-2xl font-bold text-center mb-2">
                Why you should choose this fantastish workspace?
            </h2>
            <p className="text-center text-gray-500 mb-10">
                Or other further details of project
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-12">
                <FeatureCard
                    icon={<Navigation size={28} />}
                    title="So easy to navigate!"
                    description="This website is a user-friendly task management platform built specifically for university students."
                />
                <FeatureCard
                    icon={<Laptop size={28} />}
                    title="Keep all structured"
                    description="This platform is built to assist students in handling their university tasks in a structured and efficient way."
                />
                <FeatureCard
                    icon={<Calendar size={28} />}
                    title="Never miss deadline"
                    description="Everything is clearly laid out so students can focus on completing their work—without the last-minute rush or forgotten dates."
                />
            </div>

            {/* Features second row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <FeatureCard
                    icon={<Instagram size={28} />}
                    title="Notifications"
                    description="reminders about unpaid debts or new expenses in groups"
                />
                <FeatureCard
                    icon={<Monitor size={28} />}
                    title="Task Overview"
                    description="A comprehensive view of all your tasks and deadlines"
                />
                <FeatureCard
                    icon={<Cog size={28} />}
                    title="Settings"
                    description="Customize your experience and manage your preferences"
                />
            </div>
        </section>
    );
}
