

import { useEffect, useState } from "react";
import {
    Plus,
    Search,
    X,
    Trash2,
    Users,
} from "lucide-react";
import AdminLayout from "../../layouts/AdminLayout";

const defaultDivisions = [
    {
        id: 1,
        name: "TE-A",
        department: "Computer Engineering",
        semester: 5,
        students: 60,
        academicYear: "2026-27",
    },
    {
        id: 2,
        name: "TE-B",
        department: "Computer Engineering",
        semester: 5,
        students: 58,
        academicYear: "2026-27",
    },
    {
        id: 3,
        name: "SE-A",
        department: "Computer Engineering",
        semester: 3,
        students: 55,
        academicYear: "2026-27",
    },
];

const emptyForm = {
    name: "",
    department: "Computer Engineering",
    semester: "5",
    students: "",
    academicYear: "2026-27",
};

function Divisions() {
    const [divisions, setDivisions] = useState(() => {
        try {
            const saved = localStorage.getItem("timoraDivisions");
            return saved ? JSON.parse(saved) : defaultDivisions;
        } catch {
            return defaultDivisions;
        }
    });

    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState("");
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState("");

    useEffect(() => {
        localStorage.setItem("timoraDivisions", JSON.stringify(divisions));
    }, [divisions]);

    const filteredDivisions = divisions.filter((division) =>
        [
            division.name,
            division.department,
            division.academicYear,
        ]
            .join(" ")
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleAddDivision = (e) => {
        e.preventDefault();

        if (
            !form.name.trim() ||
            !form.department.trim() ||
            !form.students ||
            Number(form.students) <= 0
        ) {
            setError("Please enter valid details in all required fields.");
            return;
        }

        const duplicate = divisions.some(
            (division) =>
                division.name.toLowerCase() ===
                form.name.trim().toLowerCase() &&
                division.department.toLowerCase() ===
                form.department.trim().toLowerCase() &&
                Number(division.semester) === Number(form.semester) &&
                division.academicYear === form.academicYear
        );

        if (duplicate) {
            setError("This division already exists for this semester and academic year.");
            return;
        }

        const newDivision = {
            id: Date.now(),
            name: form.name.trim().toUpperCase(),
            department: form.department.trim(),
            semester: Number(form.semester),
            students: Number(form.students),
            academicYear: form.academicYear.trim(),
        };

        setDivisions((previous) => [...previous, newDivision]);
        setForm(emptyForm);
        setError("");
        setShowForm(false);
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this division?")) {
            setDivisions((previous) =>
                previous.filter((division) => division.id !== id)
            );
        }
    };

    const totalStudents = divisions.reduce(
        (total, division) => total + Number(division.students || 0),
        0
    );

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            Divisions Management
                        </h2>
                        <p className="text-slate-500 mt-1">
                            Manage divisions, semesters and student strength.
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setShowForm(true);
                            setError("");
                        }}
                        className="flex items-center justify-center gap-2 bg-blue-700 text-white px-5 py-3 rounded-xl hover:bg-blue-800"
                    >
                        <Plus size={18} /> Add Division
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <p className="text-sm text-slate-500">Total Divisions</p>
                        <h3 className="text-2xl font-bold text-slate-800 mt-1">
                            {divisions.length}
                        </h3>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <p className="text-sm text-slate-500">Total Students</p>
                        <h3 className="text-2xl font-bold text-slate-800 mt-1">
                            {totalStudents}
                        </h3>
                    </div>
                </div>

                {showForm && (
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center mb-5">
                            <h3 className="text-lg font-bold text-slate-800">
                                Add New Division
                            </h3>

                            <button
                                onClick={() => {
                                    setShowForm(false);
                                    setError("");
                                }}
                                className="text-slate-500 hover:text-red-600"
                            >
                                <X size={22} />
                            </button>
                        </div>

                        <form onSubmit={handleAddDivision} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Division Name *
                                    </label>
                                    <input
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="e.g. TE-C"
                                        required
                                        className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Department *
                                    </label>
                                    <input
                                        name="department"
                                        value={form.department}
                                        onChange={handleChange}
                                        required
                                        className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Semester *
                                    </label>
                                    <select
                                        name="semester"
                                        value={form.semester}
                                        onChange={handleChange}
                                        className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                                            <option key={sem} value={sem}>
                                                Semester {sem}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Number of Students *
                                    </label>
                                    <input
                                        type="number"
                                        name="students"
                                        value={form.students}
                                        onChange={handleChange}
                                        min="1"
                                        max="300"
                                        placeholder="e.g. 60"
                                        required
                                        className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Academic Year *
                                    </label>
                                    <input
                                        name="academicYear"
                                        value={form.academicYear}
                                        onChange={handleChange}
                                        placeholder="e.g. 2026-27"
                                        required
                                        className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            {error && (
                                <p className="text-sm text-red-600">{error}</p>
                            )}

                            <div className="flex gap-3">
                                <button
                                    type="submit"
                                    className="bg-blue-700 text-white px-6 py-3 rounded-xl hover:bg-blue-800"
                                >
                                    Save Division
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowForm(false);
                                        setError("");
                                    }}
                                    className="bg-slate-100 text-slate-700 px-6 py-3 rounded-xl hover:bg-slate-200"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-slate-100">
                        <div className="relative max-w-md">
                            <Search
                                className="absolute left-3 top-3 text-slate-400"
                                size={18}
                            />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search divisions..."
                                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-500 text-sm">
                                <tr>
                                    <th className="p-4">Division</th>
                                    <th className="p-4">Department</th>
                                    <th className="p-4">Semester</th>
                                    <th className="p-4">Students</th>
                                    <th className="p-4">Academic Year</th>
                                    <th className="p-4">Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredDivisions.map((division) => (
                                    <tr key={division.id} className="border-t border-slate-100">
                                        <td className="p-4 font-semibold text-blue-700">
                                            {division.name}
                                        </td>
                                        <td className="p-4 text-sm text-slate-600">
                                            {division.department}
                                        </td>
                                        <td className="p-4 text-sm text-slate-600">
                                            {division.semester}
                                        </td>
                                        <td className="p-4 text-sm text-slate-600">
                                            <span className="inline-flex items-center gap-2">
                                                <Users size={16} />
                                                {division.students}
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm text-slate-600">
                                            {division.academicYear}
                                        </td>
                                        <td className="p-4">
                                            <button
                                                onClick={() => handleDelete(division.id)}
                                                className="text-red-500 hover:text-red-700"
                                                title="Delete division"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {filteredDivisions.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="p-8 text-center text-slate-500"
                                        >
                                            No divisions found.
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

export default Divisions;
