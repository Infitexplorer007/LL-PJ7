import { useNavigate, useLocation, Link } from "react-router-dom";

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const user = JSON.parse(localStorage.getItem("user"));

    const navItems = [
        { path: "/dashboard", label: "Chat History", icon: "chat" },
        { path: "/archives", label: "Documents", icon: "description" },
        { path: "/memory", label: "Memory", icon: "psychology" },
    ];

    return (
        <aside className="fixed left-0 top-0 h-full w-64 flex flex-col p-6 z-40 bg-neutral-900/40 backdrop-blur-xl rounded-r-3xl shadow-[0_0_40px_rgba(98,0,238,0.08)] font-manrope tracking-tight">

            {/* Logo */}
            <div className="mb-10 px-2 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-container flex items-center justify-center shadow-lg shadow-primary/20">
                    <span className="material-symbols-outlined text-on-primary text-sm">
                        psychology
                    </span>
                </div>
                <div className="flex flex-col">
                    <span className="text-xl font-bold text-neutral-100">
                        Second Brain
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-indigo-400 font-semibold">
                        Intelligence Hub
                    </span>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-2">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                            location.pathname === item.path
                                ? "bg-indigo-500/20 text-indigo-300 font-semibold"
                                : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50"
                        }`}
                    >
                        <span className="material-symbols-outlined">
                            {item.icon}
                        </span>
                        <span className="text-sm">{item.label}</span>
                    </Link>
                ))}
            </nav>

            {/* Bottom Section */}
            <div className="mt-auto pt-6">
                <button
                    onClick={() => navigate("/setup")}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-primary-container text-on-primary-fixed font-bold text-sm active:scale-95 duration-200 shadow-lg shadow-primary/10"
                >
                    New Insight
                </button>

                {/* Profile */}
                <div className="mt-6 flex items-center gap-3 px-2">
                    <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center overflow-hidden border border-outline-variant/20">
                        <span className="text-on-surface font-bold">
                            {user?.name?.charAt(0) || "U"}
                        </span>
                    </div>

                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-on-surface">
                            {user?.name || "User"}
                        </span>
                        <span className="text-[10px] text-on-surface-variant">
                            {user?.role || "Member"}
                        </span>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;