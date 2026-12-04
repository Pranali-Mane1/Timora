
import { useState } from "react";
import { CalendarDays, Printer, Clock } from "lucide-react";
import TeacherLayout from "../../layouts/TeacherLayout";

const timetable = [
    {
        day: "Monday",
        lectures: [
            { time: "09:00 - 10:00", subject: "Artificial Intelligence", division: "TE-A", room: "301" },
            { time: "10:00 - 11:00", subject: "Computer Networks", division: "TE-B", room: "302" },
            { time: "11:30 - 12:30", subject: "Database Management", division: "SE-A", room: "205" },
            { time: "01:30 - 02:30", subject: "Artificial Intelligence", division: "TE-A", room: "301" },
        ],
    },
    {
        day: "Tuesday",
        lectures: [
            { time: "09:00 - 10:00", subject: "Computer Networks", division: "TE-B", room: "302" },
            { time: "10:00 - 11:00", subject: "Artificial Intelligence", division: "TE-A", room: "301" },
        ],
    },
    {
        day: "Wednesday",
        lectures: [
            { time: "11:30 - 12:30", subject: "Database Management", division: "SE-A", room: "205" },
            { time: "01:30 - 02:30", subject: "Computer Networks", division: "TE-B", room: "302" },
        ],
    },
    {
        day: "Thursday",
        lectures: [
            { time: "09:00 - 10:00", subject: "Artificial Intelligence", division: "TE-A", room: "301" },
            { time: "11:30 - 12:30", subject: "Computer Networks", division: "TE-B", room: "302" },
        ],
    },
    {
        day: "Friday",
        lectures: [
            { time: "10:00 - 11:00", subject: "Database Management", division: "SE-A", room: "205" },
            { time: "01:30 - 02:30", subject: "Artificial Intelligence", division: "TE-A", room: "301" },
        ],
    },
];

function MyTimetable() {
    const [selectedDay, setSelectedDay] = useState("Monday");

    const currentDay = timetable.find(
        (item) => item.day === selectedDay
    );

    const handlePrint = () => {
        window.print();
    };

    return (
        <TeacherLayout>
            <div className="space-y-7">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                    <div>
                        <p className="text-sm text-blue-600 font-semibold">
                            TEACHER PORTAL
                        </p>
                        <h1 className="text-3xl font-bold text-slate-800 mt-1">
                            My Timetable
                        </h1>
                        <p className="text-slate-500 mt-2">
                            View your weekly teaching schedule.
                        </p>
                    </div>

                    <button
                        onClick={handlePrint}
                        className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-5 py-3 rounded-xl text-sm font-semibold"
                    >
                        <Printer size={18} />
                        Print Timetable
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200">
                        <CalendarDays className="text-blue-600" size={25} />
                        <h2 className="text-2xl font-bold mt-3 text-slate-800">5</h2>
                        <p className="text-sm text-slate-500">Working Days</p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200">
                        <Clock className="text-blue-600" size={25} />
                        <h2 className="text-2xl font-bold mt-3 text-slate-800">18</h2>
                        <p className="text-sm text-slate-500">Weekly Lectures</p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200">
                        <CalendarDays className="text-blue-600" size={25} />
                        <h2 className="text-2xl font-bold mt-3 text-slate-800">3</h2>
                        <p className="text-sm text-slate-500">Assigned Divisions</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h2 className="text-lg font-bold text-slate-800 mb-4">
                        Select Day
                    </h2>

                    <div className="flex flex-wrap gap-2">
                        {timetable.map((item) => (
                            <button
                                key={item.day}
                                onClick={() => setSelectedDay(item.day)}
                                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${selectedDay === item.day
                                        ? "bg-blue-700 text-white"
                                        : "bg-slate-100 text-slate-600 hover:bg-blue-50"
                                    }`}
                            >
                                {item.day}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100">
                        <h2 className="text-lg font-bold text-slate-800">
                            {selectedDay}'s Lectures
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            {currentDay.lectures.length} lectures scheduled
                        </p>
                    </div>

                    {currentDay.lectures.length > 0 ? (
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
                                    {currentDay.lectures.map((lecture, index) => (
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
                                            <td className="px-6 py-4 text-slate-600">
                                                {lecture.room}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="p-8 text-center text-slate-500">
                            No lectures scheduled for this day.
                        </p>
                    )}
                </div>
            </div>
        </TeacherLayout>
    );
}

export default MyTimetable;
