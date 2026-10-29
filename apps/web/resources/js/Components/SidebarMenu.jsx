import { Link } from "@inertiajs/react";

export default function SidebarMenu({
    name,
    href,
    Icon,
    isActive,
    type = "default",
    method,
    as,
    isDesktopExpanded = true,
    onClick,
    badge,
}) {
    const isLogout = type === "logout";

    const activeClass = isActive
        ? "text-primary-600 bg-primary-50/60 border-l-[3px] border-primary-500 font-semibold"
        : isLogout
        ? "text-slate-500 hover:text-rose-600 hover:bg-rose-50/60 border-l-[3px] border-transparent"
        : "text-slate-500 hover:text-slate-800 hover:bg-slate-50 border-l-[3px] border-transparent";

    return (
        <Link
            href={href}
            method={method}
            as={as}
            title={name}
            onClick={onClick}
            className={`group flex items-center gap-3 w-full py-2.5 transition-colors duration-150 text-[13.5px] ${
                isDesktopExpanded ? "px-5" : "px-5 lg:px-0 lg:justify-center"
            } ${activeClass}`}
        >
            <Icon
                className={`w-[18px] h-[18px] shrink-0 ${
                    isActive
                        ? "text-primary-500"
                        : isLogout
                        ? "text-slate-400 group-hover:text-rose-500"
                        : "text-slate-400 group-hover:text-slate-600"
                }`}
                strokeWidth={isActive ? 2.2 : 1.8}
            />
            <span
                className={`truncate ${
                    isDesktopExpanded ? "" : "lg:hidden"
                }`}
            >
                {name}
            </span>
            {badge && isDesktopExpanded && (
                <span className="ml-auto text-[10px] font-bold uppercase tracking-wide bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded-md">
                    {badge}
                </span>
            )}
        </Link>
    );
}
