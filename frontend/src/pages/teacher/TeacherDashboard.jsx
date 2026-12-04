
import TeacherLayout from "../../layouts/TeacherLayout";
import {
    CalendarDays,
    Clock,
    BookOpen,
    Bell,
    ArrowRight,
} from "lucide-react";

const stats = [
    {
        title: "Today's Lectures",
        value: "04",
        subtitle: "Scheduled for today",
        icon: CalendarDays,
    },
    {
        title: "Weekly Workload",
        value: "18",
        subtitle: "Hours per week",
        icon: Clock,
    },
    {
        title: "Subjects Assigned",
        value: "03",
        subtitle: "Current semester",
        icon: BookOpen,
    },
];

const todaySchedule = [
    { time: "09:00 - 10:00", subject: "Artificial Intelligence", division: "TE-A", room: "Room 301" },
    { time: "10:00 - 11:00", subject: "Computer Networks", division: "TE-B", room: "Room 302" },
    { time: "11:30 - 12:30", subject: "Database Management", division: "SE-A", room: "Room 205" },
    { time: "01:30 - 02:30", subject: "Artificial Intelligence", division: "TE-A", room: "Room 301" },
];

function TeacherDashboard() {
    return (
        <TeacherLayout>
            <div className="space-y-8">
                <div>
                    <p className="text-sm text-blue-600 font-semibold">
                        TEACHER PORTAL
                    </p>
                    <h1 className="text-3xl font-bold text-slate-800 mt-1">
                        Welcome, Teacher!
                    </h1>
                    <p className="text-slate-500 mt-2">
                        Here's your teaching schedule and workload overview.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={stat.title}
                                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
                            >
                                <div className="flex justify-between items-center">
                                    <div className="p-3 bg-blue-50 rounded-xl">
                                        <Icon className="text-blue-600" size={23} />
                                    </div>
                                    <span className="text-xs text-slate-400">This semester</span>
                                </div>
                                <h2 className="text-3xl font-bold text-slate-800 mt-5">
                                    {stat.value}
                                </h2>
                                <p className="font-semibold text-slate-700 mt-1">
                                    {stat.title}
                                </p>
                                <p className="text-sm text-slate-500 mt-1">
                                    {stat.subtitle}
                                </p>
                            </div>
                        );
                    })}
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                        <div>
                            <h2 className="text-lg font-bold text-slate-800">
                                Today's Schedule
                            </h2>
                            <p className="text-sm text-slate-500 mt-1">
                                Your scheduled lectures for today
                            </p>
                        </div>
                        <CalendarDays className="text-blue-600" size={24} />
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500">
                                <tr>
                                    <th className="px-6 py-4">Time</th>
                                    <th className="px-6 py-4">Subject</th>
                                    <th className="px-6 py-4">Division</th>
                                    <th className="px-6 py-4">Room</th>
                                </tr>
                            </thead>
                            <tbody>
                                {todaySchedule.map((lecture, index) => (
                                    <tr key={index} className="border-t border-slate-100">
                                        <td className="px-6 py-4 font-medium text-slate-700">
                                            {lecture.time}
                                        </td>
                                        <td className="px-6 py-4 text-slate-700">
                                            {lecture.subject}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                                                {lecture.division}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-slate-500">
                                            {lecture.room}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="bg-blue-700 text-white p-6 rounded-2xl">
                        <div className="flex items-center gap-3">
                            <Bell size={22} />
                            <h3 className="font-semibold text-lg">Announcements</h3>
                        </div>
                        <p className="text-blue-100 text-sm mt-3">
                            Check your latest timetable updates and academic announcements here.
                        </p>
                        <button className="mt-5 flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all">
                            View announcements <ArrowRight size={16} />
                        </button>
                    </div>

                    <div className="bg-white border border-slate-200 p-6 rounded-2xl">
                        <h3 className="font-semibold text-lg text-slate-800">
                            Timetable Updates
                        </h3>
                        <p className="text-slate-500 text-sm mt-3">
                            Your timetable is currently displayed using sample data. Actual
                            updates will be connected to the backend later.
                        </p>
                    </div>
                </div>
            </div>
        </TeacherLayout>
    );
}

export default TeacherDashboard;
