
import { Users, Search, Plus, Mail } from "lucide-react";
import AdminLayout from "../../layouts/AdminLayout";

const facultyMembers = [
    {
        id: 1,
        name: "Dr. Rahul Sharma",
        department: "Computer Engineering",
        email: "rahul@college.edu",
        designation: "Professor",
        workload: "12 / 16 hrs",
    },
    {
        id: 2,
        name: "Prof. Priya Patil",
        department: "Computer Engineering",
        email: "priya@college.edu",
        designation: "Assistant Professor",
        workload: "14 / 16 hrs",
    },
    {
        id: 3,
        name: "Prof. Amit Deshmukh",
        department: "Information Technology",
        email: "amit@college.edu",
        designation: "Associate Professor",
        workload: "10 / 16 hrs",
    },
];

function Faculty() {
    return (
        <AdminLayout>
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            Faculty Management
                        </h2>
                        <p className="text-slate-500 mt-1">
                            Manage faculty details and teaching workload.
                        </p>
                    </div>

                    <button className="flex items-center justify-center gap-2 bg-blue-700 text-white px-5 py-3 rounded-xl hover:bg-blue-800">
                        <Plus size={18} />
                        Add Faculty
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-3">
                            <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
                                <Users size={22} />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Total Faculty</p>
                                <h3 className="text-2xl font-bold text-slate-800">48</h3>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                        <p className="text-sm text-slate-500">Departments</p>
                        <h3 className="text-2xl font-bold text-slate-800 mt-1">5</h3>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-5 border-b border-slate-100">
                        <div className="relative max-w-md">
                            <Search className="absolute left-3 top-3 text-slate-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search faculty..."
                                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-500 text-sm">
                                <tr>
                                    <th className="p-4">Faculty Member</th>
                                    <th className="p-4">Department</th>
                                    <th className="p-4">Designation</th>
                                    <th className="p-4">Workload</th>
                                </tr>
                            </thead>

                            <tbody>
                                {facultyMembers.map((faculty) => (
                                    <tr key={faculty.id} className="border-t border-slate-100">
                                        <td className="p-4">
                                            <p className="font-semibold text-slate-800">
                                                {faculty.name}
                                            </p>
                                            <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                                                <Mail size={13} />
                                                {faculty.email}
                                            </p>
                                        </td>
                                        <td className="p-4 text-sm text-slate-600">
                                            {faculty.department}
                                        </td>
                                        <td className="p-4 text-sm text-slate-600">
                                            {faculty.designation}
                                        </td>
                                        <td className="p-4">
                                            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                                                {faculty.workload}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

export default Faculty;
