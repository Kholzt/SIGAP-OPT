import React from "react";
import { Link, usePage } from "@inertiajs/react";
import SidebarMenu from "@/Components/SidebarMenu";
import { HelpCircle, LogOut, ChevronLeft, ChevronRight, X, ChevronsUpDown } from "lucide-react";

export default function Sidebar({
    navItems,
    currentTab,
    sidebarOpen,
    setSidebarOpen,
    isDesktopExpanded = true,
    setIsDesktopExpanded,
}) {
    const user = usePage().props.auth?.user;

    const mobileClasses = sidebarOpen
        ? "translate-x-0 shadow-2xl fixed inset-y-0 left-0 w-[280px] sm:w-64"
        : "-translate-x-full fixed inset-y-0 left-0 w-[280px] sm:w-64";

    const desktopClasses = `lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:flex ${
        isDesktopExpanded ? "lg:w-64" : "lg:w-[72px]"
    }`;

    const groupedNav = navItems.reduce((acc, item) => {
        const group = item.groupName || "Menu";
        if (!acc[group]) acc[group] = [];
        acc[group].push(item);
        return acc;
    }, {});

    const userInitials = (user?.nama || "AU")
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <>
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/30 backdrop-blur-[2px] z-[55] lg:hidden transition-opacity duration-200"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside
                className={`shrink-0 bg-white border-r border-slate-200 flex flex-col justify-between transition-all duration-200 ease-out z-[60] lg:z-40 overflow-hidden ${mobileClasses} ${desktopClasses}`}
            >
                {/* Sidebar Header: Brand */}
                <div className={`shrink-0 flex items-center h-16 border-b border-slate-100 ${
                    isDesktopExpanded ? "px-5 gap-3" : "px-5 gap-3 lg:px-0 lg:justify-center"
                }`}>
                    <div className="w-9 h-9 rounded-md bg-primary-600 flex items-center justify-center shrink-0">
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="white"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M4 20h16" />
                            <path d="M12 4l-8 16" />
                            <path d="M12 4l8 16" />
                            <path d="M8 12h8" />
                        </svg>
                    </div>
                    <div className={`flex flex-col min-w-0 ${isDesktopExpanded ? "" : "lg:hidden"}`}>
                        <span className="font-bold text-slate-900 text-sm leading-tight truncate">
                            SIGAP-TANI
                        </span>
                        <span className="text-[10.5px] font-medium text-slate-400 leading-tight">
                            v1.0 · preview
                        </span>
                    </div>

                    {/* Mobile Close */}
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(false)}
                        className="ml-auto p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors lg:hidden"
                        aria-label="Tutup Menu"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden py-4">
                    <nav className="flex flex-col">
                        {Object.entries(groupedNav).map(([group, items], groupIndex) => (
                            <div key={group} className="mb-1">
                                {/* Group label */}
                                <div
                                    className={`px-5 pt-3 pb-2 ${
                                        isDesktopExpanded ? "" : "lg:hidden"
                                    } ${groupIndex > 0 ? "mt-2" : ""}`}
                                >
                                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-slate-400 select-none">
                                        {group}
                                    </span>
                                </div>

                                {/* Compact mode divider */}
                                {!isDesktopExpanded && groupIndex > 0 && (
                                    <div className="hidden lg:block w-8 mx-auto border-t border-slate-100 my-2" />
                                )}

                                <div className={`flex flex-col ${isDesktopExpanded ? "" : "lg:items-center"}`}>
                                    {items.map((item) => (
                                        <SidebarMenu
                                            key={item.name}
                                            name={item.name}
                                            href={item.href}
                                            Icon={item.icon}
                                            isActive={currentTab === item.name}
                                            isDesktopExpanded={isDesktopExpanded}
                                            onClick={() => setSidebarOpen(false)}
                                            badge={item.badge}
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </nav>
                </div>

                {/* Footer: User Profile */}
                <div className={`shrink-0 border-t border-slate-100 ${
                    isDesktopExpanded ? "p-4" : "p-4 lg:p-2"
                }`}>
                    {/* Compact mode: icon-only logout */}
                    <div className={`${isDesktopExpanded ? "hidden" : "hidden lg:flex"} justify-center`}>
                        <Link
                            href={route("logout")}
                            method="post"
                            as="button"
                            title="Keluar"
                            className="w-10 h-10 flex items-center justify-center rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                        >
                            <LogOut className="w-[18px] h-[18px]" />
                        </Link>
                    </div>

                    {/* Expanded mode: full user card */}
                    <div className={`${isDesktopExpanded ? "" : "lg:hidden"}`}>
                        <Link
                            href={route("profile.edit")}
                            className="flex items-center gap-3 w-full rounded-md p-2 -m-1 hover:bg-slate-50 transition-colors group"
                        >
                            <div className="w-9 h-9 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold shrink-0 ring-2 ring-white">
                                {userInitials}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[13px] font-semibold text-slate-800 truncate leading-tight">
                                    {user?.nama || "Admin Utama"}
                                </p>
                                <p className="text-[11px] text-slate-400 truncate leading-tight mt-0.5">
                                    admin
                                </p>
                            </div>
                            <ChevronsUpDown className="w-4 h-4 text-slate-300 group-hover:text-slate-400 shrink-0 transition-colors" />
                        </Link>
                    </div>
                </div>
            </aside>
        </>
    );
}
