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
}) {
    const isLogout = type === "logout";

    // On mobile: always full row (w-full, flex items-center gap-3 px-3.5 py-2.5)
    // On desktop: if isDesktopExpanded: full row. If !isDesktopExpanded: w-12 h-12 p-0 justify-center
    const baseClass = isDesktopExpanded
        ? "flex items-center gap-3 w-full px-3.5 py-2.5 rounded-2xl transition-all text-sm font-medium text-left"
        : "flex items-center gap-3 w-full px-3.5 py-2.5 lg:w-12 lg:h-12 lg:p-0 lg:justify-center rounded-2xl transition-all text-sm font-medium text-left";

    const activeClass = isActive
        ? "bg-slate-900 text-white shadow-sm font-semibold"
        : isLogout
        ? "text-rose-500 hover:text-rose-700 hover:bg-rose-50"
        : "text-slate-500 hover:text-slate-900 hover:bg-slate-100/80";

    return (
        <Link
            href={href}
            method={method}
            as={as}
            title={name}
            onClick={onClick}
            className={`${baseClass} ${activeClass}`}
        >
            <Icon
                className={`w-5 h-5 shrink-0 ${
                    isDesktopExpanded ? "" : "lg:w-[22px] lg:h-[22px]"
                } ${isActive ? "text-white" : ""}`}
                strokeWidth={isActive ? 2.5 : 2}
            />
            <span
                className={`truncate ${
                    isDesktopExpanded ? "" : "lg:hidden"
                }`}
            >
                {name}
            </span>
        </Link>
    );
}
