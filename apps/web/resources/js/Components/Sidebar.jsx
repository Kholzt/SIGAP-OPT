import React from "react";
import SidebarMenu from "@/Components/SidebarMenu";
import { HelpCircle, LogOut, ChevronLeft, ChevronRight, X } from "lucide-react";

export default function Sidebar({
    navItems,
    currentTab,
    sidebarOpen,
    setSidebarOpen,
    isDesktopExpanded = true,
    setIsDesktopExpanded,
}) {
    // Mobile: full floating drawer
    const mobileClasses = sidebarOpen
        ? "translate-x-0 shadow-2xl fixed inset-y-4 left-4 right-4 sm:right-auto sm:w-80 h-[calc(100vh-2rem)]"
        : "-translate-x-[150%] fixed inset-y-4 left-4 right-4 sm:right-auto sm:w-80 h-[calc(100vh-2rem)]";

    // Desktop: sticky alongside content, width based on isDesktopExpanded
    const desktopClasses = `lg:translate-x-0 lg:shadow-sm lg:sticky lg:top-[7.5rem] lg:h-[calc(100vh-9rem)] lg:flex ${
        isDesktopExpanded ? "lg:w-64" : "lg:w-20"
    }`;

    // Group navItems by groupName
    const groupedNav = navItems.reduce((acc, item) => {
        const group = item.groupName || "Menu";
        if (!acc[group]) acc[group] = [];
        acc[group].push(item);
        return acc;
    }, {});

    return (
        <>
            {/* Mobile Backdrop Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[55] lg:hidden transition-opacity duration-300"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside
                className={`shrink-0 bg-white rounded-3xl flex flex-col justify-between transition-all duration-300 z-[60] lg:z-40 border border-slate-200/60 p-4 sm:p-5 ${
                    isDesktopExpanded ? "lg:p-4" : "lg:py-5 lg:px-2"
                } ${mobileClasses} ${desktopClasses}`}
            >
                {/* Mobile Header: Brand & Close Button */}
                <div className="flex items-center justify-between w-full pb-4 mb-2 border-b border-slate-100 lg:hidden shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="text-rose-500 bg-rose-50 p-2 rounded-xl">
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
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
                        <div>
                            <span className="font-bold text-slate-900 text-sm block leading-tight">
                                SIGAP-TANI
                            </span>
                            <span className="text-[11px] font-semibold text-slate-400">
                                Panel Navigasi
                            </span>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(false)}
                        className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors focus:outline-none"
                        title="Tutup Menu"
                        aria-label="Tutup Menu"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Main Navigation (Scrollable) */}
                <div className="flex-1 w-full overflow-y-auto overflow-x-hidden py-1">
                    <nav className="w-full flex flex-col gap-3">
                        {Object.entries(groupedNav).map(([group, items], groupIndex) => (
                            <div key={group} className="w-full flex flex-col gap-1.5">
                                {/* Group Title in Expanded / Mobile mode */}
                                <div
                                    className={`px-3 py-1 ${
                                        isDesktopExpanded ? "" : "lg:hidden"
                                    }`}
                                >
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                        {group}
                                    </span>
                                </div>

                                {/* Divider for Collapsed Desktop mode */}
                                {!isDesktopExpanded && groupIndex > 0 && (
                                    <div className="hidden lg:block w-8 mx-auto border-t border-slate-100 my-1" />
                                )}

                                <div
                                    className={`flex flex-col gap-1.5 w-full ${
                                        isDesktopExpanded ? "" : "lg:items-center"
                                    }`}
                                >
                                    {items.map((item) => (
                                        <SidebarMenu
                                            key={item.name}
                                            name={item.name}
                                            href={item.href}
                                            Icon={item.icon}
                                            isActive={currentTab === item.name}
                                            isDesktopExpanded={isDesktopExpanded}
                                            onClick={() => setSidebarOpen(false)}
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </nav>
                </div>

                {/* Footer Section: Bantuan, Keluar & Desktop Toggle */}
                <div
                    className={`w-full flex flex-col gap-2 pt-3 border-t border-slate-100 shrink-0 ${
                        isDesktopExpanded ? "" : "lg:items-center"
                    }`}
                >
                    <SidebarMenu
                        type="default"
                        name="Bantuan"
                        isActive={false}
                        Icon={HelpCircle}
                        href="#"
                        isDesktopExpanded={isDesktopExpanded}
                        onClick={() => setSidebarOpen(false)}
                    />
                    <SidebarMenu
                        type="logout"
                        name="Keluar"
                        isActive={false}
                        Icon={LogOut}
                        href={route("logout")}
                        method="post"
                        as="button"
                        isDesktopExpanded={isDesktopExpanded}
                        onClick={() => setSidebarOpen(false)}
                    />

                    {/* Desktop Collapse / Expand Toggle Button */}
                    {setIsDesktopExpanded && (
                        <button
                            type="button"
                            onClick={() => setIsDesktopExpanded((prev) => !prev)}
                            className={`hidden lg:flex items-center rounded-2xl text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-all ${
                                isDesktopExpanded
                                    ? "gap-3 w-full px-3.5 py-2.5 text-xs font-semibold"
                                    : "justify-center w-12 h-12"
                            }`}
                            title={
                                isDesktopExpanded
                                    ? "Ciutkan Sidebar"
                                    : "Perluas Sidebar"
                            }
                        >
                            {isDesktopExpanded ? (
                                <>
                                    <ChevronLeft className="w-5 h-5 shrink-0" />
                                    <span className="truncate">Ciutkan Menu</span>
                                </>
                            ) : (
                                <ChevronRight className="w-5 h-5" />
                            )}
                        </button>
                    )}
                </div>
            </aside>
        </>
    );
}
