import SidebarMenu from "@/Components/SidebarMenu";
import { usePage } from "@inertiajs/react";
import { HelpCircle, LogOut } from "lucide-react";

export default function Sidebar({ navItems, currentTab, sidebarOpen, setSidebarOpen }) {
    const mobileClasses = sidebarOpen
        ? "translate-x-0 shadow-2xl fixed inset-y-4 left-4 h-[calc(100vh-2rem)]"
        : "-translate-x-[150%] fixed inset-y-4 left-4 h-[calc(100vh-2rem)]";

    const desktopClasses = "lg:translate-x-0 lg:shadow-sm lg:sticky lg:top-[7.5rem] lg:h-[calc(100vh-9rem)] lg:flex";

    return (
        <>
            {sidebarOpen && (
                <div 
                    className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-[55] lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
            
            <aside
                className={`shrink-0 w-20 bg-white rounded-3xl flex flex-col items-center py-6 justify-between transition-transform duration-300 z-[60] lg:z-40 ${mobileClasses} ${desktopClasses}`}
            >
                <div className="w-full flex flex-col items-center gap-2">
                    <nav className="w-full flex flex-col items-center gap-3 px-2">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = currentTab === item.name;
                            return (
                                <SidebarMenu
                                    type={"default"}
                                    key={item.name}
                                    name={item.name}
                                    isActive={isActive}
                                    Icon={Icon}
                                    href={item.href}
                                />
                            );
                        })}
                    </nav>
                </div>

                <div className="w-full flex flex-col items-center gap-3 px-2 pt-4 border-t border-slate-100">
                    <SidebarMenu type={"default"} name={"Bantuan"} isActive={false} Icon={HelpCircle} href={"#"} />
                    <SidebarMenu type={"logout"} name={"Keluar"} isActive={false} Icon={LogOut} href={route('logout')} method="post" as="button" />
                </div>
            </aside>
        </>
    );
}
