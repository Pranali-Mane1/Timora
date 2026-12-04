
import { useState } from "react";
import {
    Upload, FileSpreadsheet, Clock, Users, BookOpen,
    Download, Trash2
} from "lucide-react";
import AdminLayout from "../../layouts/AdminLayout";

const initialAssignments = [
    {
        id: 1,
        faculty: "Dr. Rahul Sharma",
        subject: "Artificial Intelligence",
        division: "TE-A",
        lectures: 3,
        practicals: 2,
    },
    {
        id: 2,
        faculty: "Prof. Priya Patil",
        subject: "Computer Networks",
        division: "TE-A",
        lectures: 4,
        practicals: 1,
    },
    {
        id: 3,
        faculty: "Prof. Amit Deshmukh",
        subject: "Database Management Systems",
        division: "TE-B",
        lectures: 3,
        practicals: 2,
    },
];

function LoadDistribution() {
    const [assignments, setAssignments] = useState(initialAssignments);
    const [fileName, setFileName] = useState("");

    const totalLectures = assignments.reduce(
        (sum, item) => sum + item.lectures,
        0
    );

    const totalPracticals = assignments.reduce(
        (sum, item) => sum + item.practicals,
        0
    );

    const handleFileUpload = (event) => {
        const file = event.target.files[0];

        if (file) {
            setFileName(file.name);
            alert("File selected successfully. File processing will be added later.");
        }
    };

    const deleteAssignment = (id) => {
        setAssignments((current) =>
            current.filter((item) => item.id !== id)
        );
    };

    return (
        <AdminLayout>
            <div className="space-y-6">

                <div>
                    <h2 className="text-2xl font-bold text-slate-800">
                        Load Distribution
                    </h2>
                    <p className="text-slate-500 mt-1">
                        Manage faculty workload and subject allocation.
                    </p>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <Users className="text-blue-700 mb-3" size={24} />
                        <p className="text-sm text-slate-500">Total Assignments</p>
                        <h3 className="text-2xl font-bold text-slate-800">
                            {assignments.length}
                        </h3>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <BookOpen className="text-blue-700 mb-3" size={24} />
                        <p className="text-sm text-slate-500">Weekly Lectures</p>
                        <h3 className="text-2xl font-bold text-slate-800">
                            {totalLectures}
                        </h3>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <Clock className="text-blue-700 mb-3" size={24} />
                        <p className="text-sm text-slate-500">Weekly Practicals</p>
                        <h3 className="text-2xl font-bold text-slate-800">
                            {totalPracticals}
                        </h3>
                    </div>

                </div>

                {/* Upload Section */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
                            <FileSpreadsheet size={23} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-slate-800">
                                Upload Load Distribution
                            </h3>
                            <p className="text-sm text-slate-500">
                                Select an Excel or CSV file.
                            </p>
                        </div>
                    </div>

                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl p-8 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">
                        <Upload size={30} className="text-blue-600 mb-3" />

                        <span className="font-medium text-slate-700">
                            Click to upload a file
                        </span>

                        <span className="text-sm text-slate-400 mt-1">
                            Excel (.xlsx, .xls) or CSV
                        </span>

                        <input
                            type="file"
                            accept=".xlsx,.xls,.csv"
                            onChange={handleFileUpload}
                            className="hidden"
                        />
                    </label>

                    {fileName && (
                        <p className="mt-3 text-sm text-green-700">
                            Selected file: {fileName}
                        </p>
                    )}
                </div>

                {/* Assignment Table */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

                    <div className="p-5 border-b border-slate-100 flex justify-between items-center">
                        <div>
                            <h3 className="font-semibold text-slate-800">
                                Faculty Workload Assignments
                            </h3>
                            <p className="text-sm text-slate-500 mt-1">
                                Weekly teaching allocation.
                            </p>
                        </div>

                        <button
                            onClick={() => alert("Add assignment form will be implemented next.")}
                            className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 text-sm"
                        >
                            + Add Assignment
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-500 text-sm">
                                <tr>
                                    <th className="p-4">Faculty</th>
                                    <th className="p-4">Subject</th>
                                    <th className="p-4">Division</th>
                                    <th className="p-4">Lectures / Week</th>
                                    <th className="p-4">Practicals / Week</th>
                                    <th className="p-4">Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {assignments.map((item) => (
                                    <tr key={item.id} className="border-t border-slate-100">
                                        <td className="p-4 font-medium text-slate-800">
                                            {item.faculty}
                                        </td>
                                        <td className="p-4 text-sm text-slate-600">
                                            {item.subject}
                                        </td>
                                        <td className="p-4 text-sm text-slate-600">
                                            {item.division}
                                        </td>
                                        <td className="p-4 text-sm text-slate-600">
                                            {item.lectures}
                                        </td>
                                        <td className="p-4 text-sm text-slate-600">
                                            {item.practicals}
                                        </td>
                                        <td className="p-4">
                                            <button
                                                onClick={() => deleteAssignment(item.id)}
                                                className="text-red-500 hover:text-red-700"
                                                title="Delete assignment"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {assignments.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="p-8 text-center text-slate-500">
                                            No assignments available.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </AdminLayout>
    );
}

export default LoadDistribution;
