
import { Bell, Search, UserCircle } from "lucide-react";

function Navbar() {
    return (
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
            <div>
                <h2 className="text-xl font-bold text-slate-800">
                    Admin Dashboard
                </h2>
                <p className="text-sm text-slate-500">
                    Welcome to TIMORA Management
                </p>
            </div>

            <div className="flex items-center gap-5">
                <div className="hidden md:flex items-center bg-slate-100 px-4 py-2 rounded-lg">
                    <Search size={18} className="text-slate-400" />
                    <input
                        placeholder="Search..."
                        className="bg-transparent outline-none ml-2 w-32 text-sm"
                    />
                </div>

                <button className="relative text-slate-600">
                    <Bell size={22} />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
                </button>

                <div className="flex items-center gap-2">
                    <UserCircle size={35} className="text-blue-700" />
                    <div className="hidden sm:block">
                        <p className="text-sm font-semibold text-slate-800">
                            Admin
                        </p>
                        <p className="text-xs text-slate-500">
                            Administrator
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Navbar;
