import React, { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import Dropdown from "@/Components/Dropdown";
import {
    LayoutDashboard,
    Bug,
    TrendingUp,
    MapPin,
    Database,
    Map,
    Search,
    RefreshCw,
    Menu,
    UserCircle,
    LogOut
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
        { name: "Data OPT", href: "/opt", icon: Database, groupName: "Master Data" },
        { name: "Data Kecamatan", href: "/kecamatan", icon: Map, groupName: "Master Data" },
    ];

    return (
        <div className="min-h-screen bg-slate-100 flex flex-col text-slate-800 font-sans p-4 sm:p-6 gap-4 sm:gap-6">
            <header className="sticky top-4 sm:top-6 z-40 bg-white/90 backdrop-blur-md rounded-3xl shadow-sm border border-slate-200/50 px-4 sm:px-6 h-[72px] flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3 sm:gap-4">
                    <button
                        type="button"
                        onClick={toggleSidebar}
                        className="p-2 -ml-2 rounded-xl text-slate-600 hover:bg-slate-100 focus:outline-none transition-colors"
                        title={
                            sidebarOpen || isDesktopExpanded
                                ? "Ciutkan / Tutup Menu"
                                : "Buka / Perluas Menu"
                        }
                    >
                        <Menu className="w-5 h-5" />
                    </button>
                    
                    <div className="flex items-center gap-2 sm:gap-3">
                        <div className="text-rose-500 bg-rose-50 p-2 rounded-xl">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 20h16" />
                                <path d="M12 4l-8 16" />
                                <path d="M12 4l8 16" />
                                <path d="M8 12h8" />
                            </svg>
                        </div>
                        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 hidden sm:block">
                            {currentTab}
                        </h1>
                    </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-4">
                    <button className="p-2 sm:p-2.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-50 transition border border-slate-100 shadow-sm hidden md:block">
                        <Search className="w-4 h-4" />
                    </button>
                    <button className="p-2 sm:p-2.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-50 transition border border-slate-100 shadow-sm hidden md:block">
                        <RefreshCw className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-3 sm:pl-4 md:border-l border-slate-200">
                        <Dropdown>
                            <Dropdown.Trigger>
                                <button className="flex items-center gap-2 sm:gap-3 focus:outline-none text-left hover:opacity-80 transition-opacity bg-slate-50 px-2 sm:px-3 py-1.5 rounded-full border border-slate-100">
                                    <UserCircle className="w-7 h-7 sm:w-8 sm:h-8 text-slate-700 stroke-[1.5]" />
                                    <div className="hidden lg:block pr-2">
                                        <p className="text-sm font-bold text-slate-800 leading-none">
                                            {user?.nama || "Admin Utama"}
                                        </p>
                                        <p className="text-[11px] font-semibold text-slate-400 mt-1 truncate max-w-[120px]">
                                            {user?.email || "admin@dinas.go.id"}
                                        </p>
                                    </div>
                                </button>
                            </Dropdown.Trigger>
                            <Dropdown.Content>
                                <Dropdown.Link href={route('profile.edit')}>
                                    <div className="flex items-center gap-2">
                                        <UserCircle className="w-4 h-4" />
                                        Profil
                                    </div>
                                </Dropdown.Link>
                                <Dropdown.Link href={route('logout')} method="post" as="button">
                                    <div className="flex items-center gap-2 text-rose-600 font-medium">
                                        <LogOut className="w-4 h-4" />
                                        Keluar
                                    </div>
                                </Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </div>
            </header>

            <div className="flex-1 flex gap-4 sm:gap-6 relative">
                <Sidebar
                    navItems={navItems}
                    currentTab={currentTab}
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                    isDesktopExpanded={isDesktopExpanded}
                    setIsDesktopExpanded={toggleDesktopSidebar}
                />

                <main className="flex-1 w-full min-w-0 pb-10">
                    {children}
                </main>
            </div>
        </div>
    );
}
