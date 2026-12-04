

import { useEffect, useMemo, useState } from "react";
import {
    BookOpen,
    Plus,
    Search,
    X,
    Trash2,
} from "lucide-react";
import AdminLayout from "../../layouts/AdminLayout";

const defaultSubjects = [
    {
        id: 1,
        code: "CS301",
        name: "Artificial Intelligence",
        department: "Computer Engineering",
        semester: 5,
        type: "Theory",
        lectureHours: 3,
        practicalHours: 0,
    },
    {
        id: 2,
        code: "CS302",
        name: "Computer Networks",
        department: "Computer Engineering",
        semester: 5,
        type: "Theory",
        lectureHours: 3,
        practicalHours: 0,
    },
    {
        id: 3,
        code: "CS303",
        name: "Database Management Systems",
        department: "Computer Engineering",
        semester: 5,
        type: "Theory",
        lectureHours: 3,
        practicalHours: 0,
    },
    {
        id: 4,
        code: "CS304",
        name: "Operating Systems",
        department: "Computer Engineering",
        semester: 5,
        type: "Theory",
        lectureHours: 3,
        practicalHours: 0,
    },
];

const emptyForm = {
    code: "",
    name: "",
    department: "Computer Engineering",
    semester: "5",
    type: "Theory",
    lectureHours: "3",
    practicalHours: "0",
};

function Subjects() {
    const [subjects, setSubjects] = useState(() => {
        try {
            const saved = localStorage.getItem("timoraSubjects");
            return saved ? JSON.parse(saved) : defaultSubjects;
        } catch {
            return defaultSubjects;
        }
    });

    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState("");

    useEffect(() => {
        localStorage.setItem("timoraSubjects", JSON.stringify(subjects));
    }, [subjects]);

    const departments = useMemo(
        () => new Set(subjects.map((subject) => subject.department)).size,
        [subjects]
    );

    const filteredSubjects = subjects.filter((subject) =>
        [
            subject.code,
            subject.name,
            subject.department,
            subject.type,
        ]
            .join(" ")
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleAddSubject = (e) => {
        e.preventDefault();

        if (
            !form.code.trim() ||
            !form.name.trim() ||
            !form.department.trim()
        ) {
            setError("Please fill in all required fields.");
            return;
        }

        const duplicate = subjects.some(
            (subject) =>
                subject.code.toLowerCase() === form.code.trim().toLowerCase()
        );

        if (duplicate) {
            setError("This subject code already exists.");
            return;
        }

        const newSubject = {
            id: Date.now(),
            code: form.code.trim().toUpperCase(),
            name: form.name.trim(),
            department: form.department.trim(),
            semester: Number(form.semester),
            type: form.type,
            lectureHours: Number(form.lectureHours),
            practicalHours: Number(form.practicalHours),
        };

        setSubjects((previous) => [...previous, newSubject]);
        setForm(emptyForm);
        setError("");
        setShowForm(false);
    };

    const handleDelete = (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this subject?"
        );

        if (confirmed) {
            setSubjects((previous) =>
                previous.filter((subject) => subject.id !== id)
            );
        }
    };

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            Subjects Management
                        </h2>
                        <p className="text-slate-500 mt-1">
                            Manage subjects, codes and semester details.
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setShowForm(true);
                            setError("");
                        }}
                        className="flex items-center justify-center gap-2 bg-blue-700 text-white px-5 py-3 rounded-xl hover:bg-blue-800"
                    >
                        <Plus size={18} /> Add Subject
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <p className="text-sm text-slate-500">Total Subjects</p>
                        <h3 className="text-2xl font-bold text-slate-800 mt-1">
                            {subjects.length}
                        </h3>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <p className="text-sm text-slate-500">Departments</p>
                        <h3 className="text-2xl font-bold text-slate-800 mt-1">
                            {departments}
                        </h3>
                    </div>
                </div>

                {showForm && (
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center mb-5">
                            <h3 className="text-lg font-bold text-slate-800">
                                Add New Subject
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

                        <form onSubmit={handleAddSubject} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Subject Code *
                                    </label>
                                    <input
                                        name="code"
                                        value={form.code}
                                        onChange={handleChange}
                                        placeholder="e.g. CS305"
                                        className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Subject Name *
                                    </label>
                                    <input
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="Enter subject name"
                                        className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                        required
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
                                        className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                        required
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
                                        Subject Type
                                    </label>
                                    <select
                                        name="type"
                                        value={form.type}
                                        onChange={handleChange}
                                        className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option>Theory</option>
                                        <option>Practical</option>
                                        <option>Lab</option>
                                        <option>Elective</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Lecture Hours / Week
                                    </label>
                                    <input
                                        type="number"
                                        name="lectureHours"
                                        min="0"
                                        max="20"
                                        value={form.lectureHours}
                                        onChange={handleChange}
                                        className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Practical Hours / Week
                                    </label>
                                    <input
                                        type="number"
                                        name="practicalHours"
                                        min="0"
                                        max="20"
                                        value={form.practicalHours}
                                        onChange={handleChange}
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
                                    Save Subject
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
                                placeholder="Search subjects..."
                                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-500 text-sm">
                                <tr>
                                    <th className="p-4">Subject Code</th>
                                    <th className="p-4">Subject Name</th>
                                    <th className="p-4">Department</th>
                                    <th className="p-4">Semester</th>
                                    <th className="p-4">Type</th>
                                    <th className="p-4">Hours / Week</th>
                                    <th className="p-4">Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredSubjects.map((subject) => (
                                    <tr key={subject.id} className="border-t border-slate-100">
                                        <td className="p-4 font-semibold text-blue-700">
                                            {subject.code}
                                        </td>
                                        <td className="p-4 font-medium text-slate-800">
                                            {subject.name}
                                        </td>
                                        <td className="p-4 text-sm text-slate-600">
                                            {subject.department}
                                        </td>
                                        <td className="p-4 text-sm text-slate-600">
                                            {subject.semester}
                                        </td>
                                        <td className="p-4">
                                            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                                                {subject.type}
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm text-slate-600">
                                            {Number(subject.lectureHours || 0) +
                                                Number(subject.practicalHours || 0)}
                                        </td>
                                        <td className="p-4">
                                            <button
                                                onClick={() => handleDelete(subject.id)}
                                                className="text-red-500 hover:text-red-700"
                                                title="Delete subject"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {filteredSubjects.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan="7"
                                            className="p-8 text-center text-slate-500"
                                        >
                                            No subjects found.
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

export default Subjects;
