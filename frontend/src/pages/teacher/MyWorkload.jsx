
import { Clock, BookOpen, CalendarDays, TrendingUp } from "lucide-react";
import TeacherLayout from "../../layouts/TeacherLayout";

const workload = [
    {
        subject: "Artificial Intelligence",
        code: "PCC-301",
        division: "TE-A",
        lectures: 6,
        practicals: 2,
        hours: 8,
    },
    {
        subject: "Computer Networks",
        code: "PCC-302",
        division: "TE-B",
        lectures: 4,
        practicals: 2,
        hours: 6,
    },
    {
        subject: "Database Management",
        code: "PCC-303",
        division: "SE-A",
        lectures: 3,
        practicals: 1,
        hours: 4,
    },
];

function MyWorkload() {
    const totalLectures = workload.reduce(
        (total, item) => total + item.lectures,
        0
    );

    const totalPracticals = workload.reduce(
        (total, item) => total + item.practicals,
        0
    );

    const totalHours = workload.reduce(
        (total, item) => total + item.hours,
        0
    );

    return (
        <TeacherLayout>
            <div className="space-y-8">
                {/* Page Heading */}
                <div>
                    <p className="text-sm text-blue-600 font-semibold">
                        TEACHER PORTAL
                    </p>
                    <h1 className="text-3xl font-bold text-slate-800 mt-1">
                        My Workload
                    </h1>
                    <p className="text-slate-500 mt-2">
                        View your assigned subjects and weekly teaching hours.
                    </p>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                        <Clock className="text-blue-600" size={25} />
                        <h2 className="text-3xl font-bold text-slate-800 mt-4">
                            {totalHours}
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Total Weekly Hours
                        </p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                        <BookOpen className="text-indigo-600" size={25} />
                        <h2 className="text-3xl font-bold text-slate-800 mt-4">
                            {workload.length}
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Assigned Subjects
                        </p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                        <CalendarDays className="text-green-600" size={25} />
                        <h2 className="text-3xl font-bold text-slate-800 mt-4">
                            {totalLectures}
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Weekly Lectures
                        </p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                        <TrendingUp className="text-orange-600" size={25} />
                        <h2 className="text-3xl font-bold text-slate-800 mt-4">
                            {totalPracticals}
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Weekly Practicals
                        </p>
                    </div>
                </div>

                {/* Workload Table */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100">
                        <h2 className="text-lg font-bold text-slate-800">
                            Subject-wise Workload
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Your assigned teaching responsibilities
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500">
                                <tr>
                                    <th className="px-6 py-4">Subject</th>
                                    <th className="px-6 py-4">Subject Code</th>
                                    <th className="px-6 py-4">Division</th>
                                    <th className="px-6 py-4">Lectures</th>
                                    <th className="px-6 py-4">Practicals</th>
                                    <th className="px-6 py-4">Total Hours</th>
                                </tr>
                            </thead>

                            <tbody>
                                {workload.map((item) => (
                                    <tr
                                        key={item.code}
                                        className="border-t border-slate-100 hover:bg-slate-50"
                                    >
                                        <td className="px-6 py-4 font-semibold text-slate-700">
                                            {item.subject}
                                        </td>
                                        <td className="px-6 py-4 text-slate-500">
                                            {item.code}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                                                {item.division}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-slate-700">
                                            {item.lectures}
                                        </td>
                                        <td className="px-6 py-4 text-slate-700">
                                            {item.practicals}
                                        </td>
                                        <td className="px-6 py-4 font-bold text-blue-700">
                                            {item.hours} hrs
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                            <tfoot className="bg-slate-50 font-bold text-slate-700">
                                <tr>
                                    <td className="px-6 py-4" colSpan="3">
                                        Total
                                    </td>
                                    <td className="px-6 py-4">{totalLectures}</td>
                                    <td className="px-6 py-4">{totalPracticals}</td>
                                    <td className="px-6 py-4 text-blue-700">
                                        {totalHours} hrs
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>

                {/* Workload Progress */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                    <h2 className="text-lg font-bold text-slate-800">
                        Workload Distribution
                    </h2>
                    <p className="text-sm text-slate-500 mt-1 mb-6">
                        Weekly hours allocated to each subject
                    </p>

                    <div className="space-y-5">
                        {workload.map((item) => (
                            <div key={item.code}>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="font-medium text-slate-700">
                                        {item.subject}
                                    </span>
                                    <span className="text-slate-500">
                                        {item.hours} hours
                                    </span>
                                </div>

                                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-blue-600 rounded-full"
                                        style={{
                                            width: `${(item.hours / totalHours) * 100}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </TeacherLayout>
    );
}

export default MyWorkload;
