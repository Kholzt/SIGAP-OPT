import React, { useState } from "react";
import { usePage } from "@inertiajs/react";
import {
    LayoutDashboard,
    Bug,
    TrendingUp,
    MapPin,
    Database,
    Map,
    CloudRain,
    Search,
    Bell,
    MessageSquare,
    Moon,
    Menu,
    UserCircle,
} from "lucide-react";
import Sidebar from "@/Components/Sidebar";

export default function AdminLayout({ children, currentTab = "Dashboard" }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isDesktopExpanded, setIsDesktopExpanded] = useState(() => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("admin_sidebar_expanded");
            return saved !== null ? saved === "true" : true;
        }
        return true;
    });

    const toggleDesktopSidebar = (val) => {
        setIsDesktopExpanded((prev) => {
            const next = typeof val === "function" ? val(prev) : typeof val === "boolean" ? val : !prev;
            if (typeof window !== "undefined") {
                localStorage.setItem("admin_sidebar_expanded", String(next));
            }
            return next;
        });
    };

    const toggleSidebar = () => {
        if (typeof window !== "undefined" && window.innerWidth >= 1024) {
            toggleDesktopSidebar();
        } else {
            setSidebarOpen((prev) => !prev);
        }
    };

    const user = usePage().props.auth?.user;

    const navItems = [
        { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, groupName: "Overview" },
        { name: "Model Prediksi", href: "/model-prediksi", icon: TrendingUp, groupName: "Analitik" },
        { name: "Status Endemis", href: "/status-endemis", icon: MapPin, groupName: "Analitik" },
        { name: "Data Serangan OPT", href: "/data-serangan", icon: Bug, groupName: "Master Data" },
        { name: "Data Curah Hujan", href: "/curah-hujan", icon: CloudRain, groupName: "Master Data" },
        { name: "Data OPT", href: "/opt", icon: Database, groupName: "Master Data" },
        { name: "Data Kecamatan", href: "/kecamatan", icon: Map, groupName: "Master Data" },
    ];

    const userInitials = (user?.nama || "AU")
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="min-h-screen bg-slate-50 flex text-slate-800 font-sans">
            {/* Sidebar */}
            <Sidebar
                navItems={navItems}
                currentTab={currentTab}
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
                isDesktopExpanded={isDesktopExpanded}
                setIsDesktopExpanded={toggleDesktopSidebar}
            />

            {/* Main area: navbar + content */}
            <div className="flex-1 flex flex-col min-w-0 min-h-screen">
                {/* Navbar */}
                <header className="sticky top-0 z-30 bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 sm:px-6 shrink-0">
                    {/* Left side: hamburger + breadcrumb */}
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={toggleSidebar}
                            className="p-2 -ml-2 rounded-md text-slate-500 hover:text-slate-700 hover:bg-slate-100 focus:outline-none transition-colors"
                        >
                            <Menu className="w-5 h-5" />
                        </button>

                        {/* Breadcrumb */}
                        <nav className="hidden sm:flex items-center gap-1.5 text-sm">
                            <span className="text-slate-400 font-medium">Workspace</span>
                            <span className="text-slate-300">›</span>
                            <span className="text-slate-800 font-semibold">{currentTab}</span>
                        </nav>
                    </div>

                    {/* Right side: search + actions + avatar */}
                    <div className="flex items-center gap-2 sm:gap-3">
                        {/* Search input */}
                        <div className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-md px-3.5 py-2 w-52 lg:w-64 text-sm text-slate-400 hover:border-slate-300 transition-colors cursor-text">
                            <Search className="w-4 h-4 text-slate-400 shrink-0" />
                            <span className="flex-1 text-left">Search...</span>
                            <kbd className="hidden lg:inline-flex items-center gap-0.5 text-[10px] font-semibold text-slate-400 bg-white border border-slate-200 rounded-md px-1.5 py-0.5">
                                ⌘K
                            </kbd>
                        </div>

                        {/* Icon buttons */}
                        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-md transition-colors relative hidden sm:block">
                            <Bell className="w-[18px] h-[18px]" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-md transition-colors relative hidden sm:block">
                            <MessageSquare className="w-[18px] h-[18px]" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full ring-2 ring-white" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-md transition-colors hidden sm:block">
                            <Moon className="w-[18px] h-[18px]" />
                        </button>

                        {/* Avatar */}
                        <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold ring-2 ring-white ml-1">
                            {userInitials}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
