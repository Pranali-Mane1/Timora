
import { useState } from "react";
import {
    CalendarDays,
    Clock,
    Users,
    BookOpen,
    Settings2,
    WandSparkles,
    CheckCircle,
} from "lucide-react";
import AdminLayout from "../../layouts/AdminLayout";

function GenerateTimetable() {
    const [formData, setFormData] = useState({
        department: "Computer Engineering",
        semester: "5",
        division: "TE-A",
        academicYear: "2026-27",
        workingDays: "Monday - Friday",
        lecturesPerDay: "6",
        lectureDuration: "60",
        startTime: "09:00",
        lunchBreak: "12:00",
    });

    const [generated, setGenerated] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setGenerated(false);
    };

    const handleGenerate = (e) => {
        e.preventDefault();
        setGenerated(true);
    };

    return (
        <AdminLayout>
            <div className="space-y-6">

                {/* Page Heading */}
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">
                        Generate Timetable
                    </h2>
                    <p className="text-slate-500 mt-1">
                        Configure academic settings and generate an optimized timetable.
                    </p>
                </div>

                {/* Information Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <Users className="text-blue-700 mb-3" size={24} />
                        <p className="text-sm text-slate-500">Faculty Available</p>
                        <h3 className="text-2xl font-bold text-slate-800">48</h3>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <BookOpen className="text-blue-700 mb-3" size={24} />
                        <p className="text-sm text-slate-500">Total Subjects</p>
                        <h3 className="text-2xl font-bold text-slate-800">32</h3>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <CalendarDays className="text-blue-700 mb-3" size={24} />
                        <p className="text-sm text-slate-500">Working Days</p>
                        <h3 className="text-2xl font-bold text-slate-800">5 Days</h3>
                    </div>

                </div>

                {/* Configuration Form */}
                <form
                    onSubmit={handleGenerate}
                    className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
                >

                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
                            <Settings2 size={23} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-slate-800">
                                Timetable Configuration
                            </h3>
                            <p className="text-sm text-slate-500">
                                Enter the academic and scheduling details.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Department
                            </label>
                            <select
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option>Computer Engineering</option>
                                <option>Information Technology</option>
                                <option>Electronics Engineering</option>
                                <option>Mechanical Engineering</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Semester
                            </label>
                            <select
                                name="semester"
                                value={formData.semester}
                                onChange={handleChange}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                                    <option key={sem} value={sem}>
                                        Semester {sem}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Division
                            </label>
                            <select
                                name="division"
                                value={formData.division}
                                onChange={handleChange}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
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
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Academic Year
                            </label>
                            <input
                                type="text"
                                name="academicYear"
                                value={formData.academicYear}
                                onChange={handleChange}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Working Days
                            </label>
                            <select
                                name="workingDays"
                                value={formData.workingDays}
                                onChange={handleChange}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option>Monday - Friday</option>
                                <option>Monday - Saturday</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Lectures Per Day
                            </label>
                            <select
                                name="lecturesPerDay"
                                value={formData.lecturesPerDay}
                                onChange={handleChange}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                {[4, 5, 6, 7, 8].map((num) => (
                                    <option key={num} value={num}>{num} Lectures</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Lecture Duration (Minutes)
                            </label>
                            <select
                                name="lectureDuration"
                                value={formData.lectureDuration}
                                onChange={handleChange}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="45">45 Minutes</option>
                                <option value="50">50 Minutes</option>
                                <option value="60">60 Minutes</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                College Start Time
                            </label>
                            <input
                                type="time"
                                name="startTime"
                                value={formData.startTime}
                                onChange={handleChange}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Lunch Break Start
                            </label>
                            <input
                                type="time"
                                name="lunchBreak"
                                value={formData.lunchBreak}
                                onChange={handleChange}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                    </div>

                    <div className="mt-8 border-t border-slate-100 pt-6">
                        <button
                            type="submit"
                            className="flex items-center justify-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-xl hover:bg-blue-800 transition"
                        >
                            <WandSparkles size={19} />
                            Generate Timetable
                        </button>
                    </div>

                    {generated && (
                        <div className="mt-5 p-4 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3">
                            <CheckCircle className="text-green-600 mt-1" size={20} />
                            <div>
                                <p className="font-semibold text-green-800">
                                    Configuration submitted successfully!
                                </p>
                                <p className="text-sm text-green-700 mt-1">
                                    Timetable generation will be connected to the scheduling
                                    algorithm and backend in the next development phase.
                                </p>
                            </div>
                        </div>
                    )}

                </form>

            </div>
        </AdminLayout>
    );
}

export default GenerateTimetable;
