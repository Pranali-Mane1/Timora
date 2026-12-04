

import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    CalendarDays,
    Clock,
    GraduationCap,
    LogOut,
    UserCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const menuItems = [
    {
        name: "Dashboard",
        path: "/teacher",
        icon: LayoutDashboard,
    },
    {
        name: "My Timetable",
        path: "/teacher/timetable",
        icon: CalendarDays,
    },
    {
        name: "My Workload",
        path: "/teacher/workload",
        icon: Clock,
    },
];

function TeacherSidebar() {
    const { logout, user } = useAuth();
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
                    <p className="text-xs text-slate-400">Teacher Portal</p>
                </div>
            </div>

            {/* Teacher Profile */}
            <div className="p-5 border-b border-slate-800 flex items-center gap-3">
                <div className="bg-blue-700 rounded-full p-2">
                    <UserCircle size={25} />
                </div>

                <div className="min-w-0">
                    <p className="font-semibold text-sm truncate">
                        {user?.email || "Teacher"}
                    </p>
                    <p className="text-xs text-slate-400">Faculty Member</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2">
                <p className="text-xs uppercase tracking-wider text-slate-500 px-4 mb-3">
                    Teacher Menu
                </p>

                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/teacher"}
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

            {/* Logout */}
            <div className="p-4 border-t border-slate-800">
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

export default TeacherSidebar;
