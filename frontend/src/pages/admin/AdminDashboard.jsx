
import {
    Users,
    BookOpen,
    Building2,
    CalendarCheck,
    Upload,
    CalendarDays,
    ArrowUpRight,
} from "lucide-react";

import AdminLayout from "../../layouts/AdminLayout";

const stats = [
    {
        title: "Total Faculty",
        value: "48",
        description: "Registered faculty members",
        icon: Users,
        color: "blue",
    },
    {
        title: "Total Subjects",
        value: "32",
        description: "Available academic subjects",
        icon: BookOpen,
        color: "purple",
    },
    {
        title: "Total Divisions",
        value: "08",
        description: "Active student divisions",
        icon: Building2,
        color: "orange",
    },
    {
        title: "Timetable Status",
        value: "Ready",
        description: "Last generated timetable",
        icon: CalendarCheck,
        color: "green",
    },
];

const activities = [
    {
        title: "Faculty data updated",
        time: "Recently",
        status: "Completed",
    },
    {
        title: "Load distribution pending",
        time: "Awaiting upload",
        status: "Pending",
    },
    {
        title: "Timetable generation",
        time: "Not started",
        status: "Pending",
    },
];

function AdminDashboard() {
    return (
        <AdminLayout>
            <div className="space-y-8">

                {/* Welcome */}
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Dashboard Overview
                    </h1>
                    <p className="text-slate-500 mt-1">
                        Here's what's happening in your institution.
                    </p>
                </div>

                {/* Statistics */}
                <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        const colors = {
                            blue: "bg-blue-100 text-blue-700",
                            purple: "bg-purple-100 text-purple-700",
                            orange: "bg-orange-100 text-orange-700",
                            green: "bg-green-100 text-green-700",
                        };

                        return (
                            <div
                                key={stat.title}
                                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                            >
                                <div className="flex justify-between items-center">
                                    <div className={`p-3 rounded-xl ${colors[stat.color]}`}>
                                        <Icon size={24} />
                                    </div>

                                    <ArrowUpRight size={19} className="text-slate-400" />
                                </div>

                                <h3 className="text-sm text-slate-500 mt-5">
                                    {stat.title}
                                </h3>

                                <p className="text-3xl font-bold text-slate-900 mt-1">
                                    {stat.value}
                                </p>

                                <p className="text-xs text-slate-400 mt-2">
                                    {stat.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Quick Actions */}
                <div>
                    <h2 className="text-lg font-bold text-slate-800 mb-4">
                        Quick Actions
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-5">

                        <button
                            onClick={() => window.location.href = "/admin/load-distribution"}
                            className="bg-blue-800 hover:bg-blue-900 text-white p-6 rounded-2xl text-left transition"
                        >
                            <Upload size={28} className="mb-4" />
                            <h3 className="font-semibold text-lg">
                                Upload Load Distribution
                            </h3>
                            <p className="text-sm text-blue-200 mt-2">
                                Upload faculty workload information.
                            </p>
                        </button>

                        <button
                            onClick={() => window.location.href = "/admin/generate"}
                            className="bg-white hover:bg-slate-50 border border-slate-200 p-6 rounded-2xl text-left transition"
                        >
                            <CalendarDays size={28} className="text-blue-700 mb-4" />
                            <h3 className="font-semibold text-lg text-slate-800">
                                Generate Timetable
                            </h3>
                            <p className="text-sm text-slate-500 mt-2">
                                Create an optimized academic timetable.
                            </p>
                        </button>

                    </div>
                </div>

                {/* Recent Activities */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                    <h2 className="text-lg font-bold text-slate-800 mb-5">
                        Recent Activities
                    </h2>

                    <div className="space-y-5">
                        {activities.map((activity) => (
                            <div
                                key={activity.title}
                                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                            >
                                <div>
                                    <p className="font-semibold text-slate-800">
                                        {activity.title}
                                    </p>
                                    <p className="text-sm text-slate-400">
                                        {activity.time}
                                    </p>
                                </div>

                                <span className={`text-xs font-semibold px-3 py-2 rounded-full w-fit ${activity.status === "Completed"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-orange-100 text-orange-700"
                                    }`}>
                                    {activity.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </AdminLayout>
    );
}

export default AdminDashboard;
