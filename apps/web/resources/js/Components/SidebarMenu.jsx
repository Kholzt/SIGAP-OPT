import { Link } from "@inertiajs/react";

export default function SidebarMenu({ name, href, Icon, isActive, type, method, as }) {
    const menuClass = type === "default" 
        ? "text-slate-400 hover:text-slate-800 hover:bg-slate-50" 
        : "text-rose-400 hover:text-rose-600 hover:bg-rose-50"
    
    return (
        <Link
            key={name}
            href={href}
            method={method}
            as={as}
            title={name}
            className={`flex items-center justify-center w-12 h-12 rounded-2xl transition-all ${isActive
                ? "bg-slate-900 text-white shadow-md"
                : menuClass
                }`}
        >
            <Icon
                className={`w-[22px] h-[22px] ${isActive ? "text-white" : ""}`}
                strokeWidth={isActive ? 2.5 : 2}
            />
        </Link>
    );
}
