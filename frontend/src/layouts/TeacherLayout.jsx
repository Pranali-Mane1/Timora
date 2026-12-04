import TeacherSidebar from "../components/TeacherSidebar";

function TeacherLayout({ children }) {
    return (
        <div className="min-h-screen bg-slate-100 md:flex">
            <TeacherSidebar />

            <div className="flex-1 min-w-0">
                {/* Top Navbar */}
                <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
                    <div>
                        <h2 className="font-semibold text-slate-800">
                            Teacher Dashboard
                        </h2>
                        <p className="text-xs text-slate-500">
                            Timora Management System
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="text-right">
                            <p className="text-sm font-semibold text-slate-800">
                                Teacher
                            </p>
                            <p className="text-xs text-slate-500">
                                Faculty Member
                            </p>
                        </div>

                        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                            T
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-5 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}

export default TeacherLayout;
