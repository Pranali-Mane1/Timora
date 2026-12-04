

import { NavLink, useNavigate } from "react-router-dom";

import {
    LayoutDashboard,
    Users,
    BookOpen,
    Building2,
    Upload,
    CalendarDays,
    Settings,
    LogOut,
    GraduationCap,
    Clock,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const menuItems = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { name: "Faculty", path: "/admin/faculty", icon: Users },
    { name: "Subjects", path: "/admin/subjects", icon: BookOpen },
    { name: "Divisions", path: "/admin/divisions", icon: Building2 },
    {
        name: "Load Distribution",
        path: "/admin/load-distribution",
        icon: Upload,
    },
    {
        name: "Generate Timetable",
        path: "/admin/generate",
        icon: CalendarDays,
    },
    {
        name: "Manage Timetable",
        path: "/admin/timetable",
        icon: Clock,
    },
];

function Sidebar() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/", { replace: true });
    };

    return (
        <aside className="w-64 min-h-screen bg-slate-950 text-white flex flex-col shrink-0">

            {/* Logo */}
            <div className="p-6 border-b border-slate-800 flex items-center gap-3">
                <GraduationCap size={32} className="text-blue-400" />
                <div>
                    <h1 className="font-bold text-xl tracking-wide">Timora</h1>
                    <p className="text-xs text-slate-400">Admin Portal</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2">
                <p className="text-xs uppercase tracking-wider text-slate-500 px-4 mb-3">
                    Main Menu
                </p>

                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/admin"}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${isActive
                                    ? "bg-blue-700 text-white shadow-lg"
                                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                }`
                            }
                        >
                            <Icon size={19} />
                            {item.name}
                        </NavLink>
                    );
                })}
            </nav>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-slate-800 space-y-2">
                <NavLink
                    to="/admin/settings"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${isActive
                            ? "bg-blue-700 text-white"
                            : "text-slate-300 hover:bg-slate-800 hover:text-white"
                        }`
                    }
                >
                    <Settings size={19} />
                    Settings
                </NavLink>

                <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-slate-800 rounded-xl w-full text-sm"
                >
                    <LogOut size={19} />
                    Logout
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
