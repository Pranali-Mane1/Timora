
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function AdminLayout({ children }) {
    return (
        <div className="min-h-screen bg-slate-100 md:flex">
            <Sidebar />

            <div className="flex-1 min-w-0">
                <Navbar />

                <main className="p-5 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;
