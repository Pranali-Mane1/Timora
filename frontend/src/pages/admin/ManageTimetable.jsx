

import { useState } from "react";
import {
    CalendarDays,
    Download,
    Printer,
    Filter,
    FileSpreadsheet,
    FileText,
} from "lucide-react";
import AdminLayout from "../../layouts/AdminLayout";

const timetableData = [
    {
        day: "Monday",
        periods: [
            { time: "09:00 - 10:00", subject: "AI", faculty: "Rahul Sharma", room: "301" },
            { time: "10:00 - 11:00", subject: "CN", faculty: "Priya Patil", room: "302" },
            { time: "11:00 - 12:00", subject: "DBMS", faculty: "Amit Deshmukh", room: "301" },
            { time: "12:00 - 01:00", subject: "Lunch Break", faculty: "", room: "" },
            { time: "01:00 - 02:00", subject: "OS", faculty: "Neha Joshi", room: "303" },
            { time: "02:00 - 03:00", subject: "AI Lab", faculty: "Rahul Sharma", room: "Lab 1" },
        ],
    },
    {
        day: "Tuesday",
        periods: [
            { time: "09:00 - 10:00", subject: "CN", faculty: "Priya Patil", room: "302" },
            { time: "10:00 - 11:00", subject: "AI", faculty: "Rahul Sharma", room: "301" },
            { time: "11:00 - 12:00", subject: "OS", faculty: "Neha Joshi", room: "303" },
            { time: "12:00 - 01:00", subject: "Lunch Break", faculty: "", room: "" },
            { time: "01:00 - 02:00", subject: "DBMS", faculty: "Amit Deshmukh", room: "301" },
            { time: "02:00 - 03:00", subject: "CN Lab", faculty: "Priya Patil", room: "Lab 2" },
        ],
    },
    {
        day: "Wednesday",
        periods: [
            { time: "09:00 - 10:00", subject: "DBMS", faculty: "Amit Deshmukh", room: "301" },
            { time: "10:00 - 11:00", subject: "OS", faculty: "Neha Joshi", room: "303" },
            { time: "11:00 - 12:00", subject: "AI", faculty: "Rahul Sharma", room: "301" },
            { time: "12:00 - 01:00", subject: "Lunch Break", faculty: "", room: "" },
            { time: "01:00 - 02:00", subject: "CN", faculty: "Priya Patil", room: "302" },
            { time: "02:00 - 03:00", subject: "DBMS Lab", faculty: "Amit Deshmukh", room: "Lab 3" },
        ],
    },
    {
        day: "Thursday",
        periods: [
            { time: "09:00 - 10:00", subject: "OS", faculty: "Neha Joshi", room: "303" },
            { time: "10:00 - 11:00", subject: "DBMS", faculty: "Amit Deshmukh", room: "301" },
            { time: "11:00 - 12:00", subject: "CN", faculty: "Priya Patil", room: "302" },
            { time: "12:00 - 01:00", subject: "Lunch Break", faculty: "", room: "" },
            { time: "01:00 - 02:00", subject: "AI", faculty: "Rahul Sharma", room: "301" },
            { time: "02:00 - 03:00", subject: "OS Lab", faculty: "Neha Joshi", room: "Lab 1" },
        ],
    },
    {
        day: "Friday",
        periods: [
            { time: "09:00 - 10:00", subject: "AI", faculty: "Rahul Sharma", room: "301" },
            { time: "10:00 - 11:00", subject: "CN", faculty: "Priya Patil", room: "302" },
            { time: "11:00 - 12:00", subject: "DBMS", faculty: "Amit Deshmukh", room: "301" },
            { time: "12:00 - 01:00", subject: "Lunch Break", faculty: "", room: "" },
            { time: "01:00 - 02:00", subject: "OS", faculty: "Neha Joshi", room: "303" },
            { time: "02:00 - 03:00", subject: "Project", faculty: "Rahul Sharma", room: "301" },
        ],
    },
];

function ManageTimetable() {
    const [division, setDivision] = useState("TE-A");
    const [semester, setSemester] = useState("5");

    const handlePrint = () => {
        window.print();
    };

    const escapeCSV = (value) => {
        return `"${String(value ?? "").replace(/"/g, '""')}"`;
    };

    const handleDownloadCSV = () => {
        const headers = [
            "Day",
            "Time",
            "Subject",
            "Faculty",
            "Room",
            "Division",
            "Semester",
            "Academic Year",
        ];

        const rows = timetableData.flatMap((day) =>
            day.periods.map((period) => [
                day.day,
                period.time,
                period.subject,
                period.faculty,
                period.room,
                division,
                semester,
                "2026-27",
            ])
        );

        const csvContent = [
            headers,
            ...rows,
        ]
            .map((row) => row.map(escapeCSV).join(","))
            .join("\r\n");

        const blob = new Blob(["\uFEFF" + csvContent], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `Timora_${division}_Semester_${semester}_Timetable.csv`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 no-print">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            Manage Timetable
                        </h2>
                        <p className="text-slate-500 mt-1">
                            View and manage the weekly academic schedule.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={handlePrint}
                            className="flex items-center gap-2 border border-slate-300 px-4 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50"
                        >
                            <Printer size={18} />
                            Print / PDF
                        </button>

                        <button
                            onClick={handleDownloadCSV}
                            className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl hover:bg-emerald-700"
                        >
                            <FileSpreadsheet size={18} />
                            Download CSV
                        </button>

                        <button
                            onClick={handlePrint}
                            className="flex items-center gap-2 bg-blue-700 text-white px-4 py-2.5 rounded-xl hover:bg-blue-800"
                        >
                            <FileText size={18} />
                            Download PDF
                        </button>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm no-print">
                    <div className="flex items-center gap-2 mb-4 text-slate-700 font-semibold">
                        <Filter size={19} />
                        Timetable Filters
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-slate-600 mb-2">
                                Division
                            </label>
                            <select
                                value={division}
                                onChange={(e) => setDivision(e.target.value)}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3"
                            >
                                <option>TE-A</option>
                                <option>TE-B</option>
                                <option>SE-A</option>
                                <option>SE-B</option>
                                <option>BE-A</option>
                                <option>BE-B</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm text-slate-600 mb-2">
                                Semester
                            </label>
                            <select
                                value={semester}
                                onChange={(e) => setSemester(e.target.value)}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3"
                            >
                                {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                                    <option key={sem} value={sem}>
                                        Semester {sem}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                <div id="printable-timetable" className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="bg-blue-100 text-blue-700 p-3 rounded-xl print-hide">
                            <CalendarDays size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800 text-xl">
                                Timora - Weekly Timetable
                            </h3>
                            <p className="text-sm text-slate-500 mt-1">
                                {division} | Semester {semester} | Academic Year 2026-27
                            </p>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[900px] border-collapse text-center timetable-print-table">
                            <thead>
                                <tr className="bg-slate-900 text-white">
                                    <th className="p-3 border border-slate-700">
                                        Day / Time
                                    </th>

                                    {timetableData[0].periods.map((period, index) => (
                                        <th
                                            key={index}
                                            className="p-3 border border-slate-700 text-xs"
                                        >
                                            {period.time}
                                        </th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody>
                                {timetableData.map((day) => (
                                    <tr key={day.day}>
                                        <td className="p-3 bg-slate-100 font-semibold text-slate-800 border border-slate-200">
                                            {day.day}
                                        </td>

                                        {day.periods.map((period, index) => (
                                            <td
                                                key={index}
                                                className={`p-3 border border-slate-200 ${period.subject === "Lunch Break"
                                                        ? "bg-amber-50"
                                                        : "bg-blue-50"
                                                    }`}
                                            >
                                                <p className="font-semibold text-slate-800 text-sm">
                                                    {period.subject}
                                                </p>

                                                {period.faculty && (
                                                    <p className="text-xs text-slate-500 mt-1">
                                                        {period.faculty}
                                                    </p>
                                                )}

                                                {period.room && (
                                                    <p className="text-xs text-blue-700 mt-1">
                                                        Room: {period.room}
                                                    </p>
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className="text-xs text-slate-400 mt-4 no-print">
                        Demonstration timetable data. Actual generated schedules will be loaded from the backend.
                    </p>
                </div>

                <style>{`
          @media print {
            @page {
              size: landscape;
              margin: 12mm;
            }

            body {
              background: white !important;
            }

            body * {
              visibility: hidden;
            }

            #printable-timetable,
            #printable-timetable * {
              visibility: visible;
            }

            #printable-timetable {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              padding: 10px !important;
              border: none !important;
              box-shadow: none !important;
              border-radius: 0 !important;
            }

            #printable-timetable table {
              width: 100% !important;
              min-width: 0 !important;
              font-size: 10px !important;
            }

            #printable-timetable th,
            #printable-timetable td {
              padding: 7px 3px !important;
              border: 1px solid #64748b !important;
              color: #111827 !important;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }

            #printable-timetable th {
              background: #e2e8f0 !important;
            }

            .no-print,
            .print-hide {
              display: none !important;
            }
          }
        `}</style>
            </div>
        </AdminLayout>
    );
}

export default ManageTimetable;
