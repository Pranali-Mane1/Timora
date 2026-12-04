

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    GraduationCap,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    ShieldCheck,
    UserRound,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [role, setRole] = useState("Admin");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (!email.trim() || !password.trim()) {
            setError("Please enter your email and password.");
            return;
        }

        // Frontend demo login; real verification will be added with the backend.
        login(email.trim(), role);

        navigate(role === "Admin" ? "/admin" : "/teacher");
    };

    const handleForgotPassword = () => {
        alert("Please contact your administrator to reset your password.");
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
            <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

                {/* LEFT SECTION */}
                <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 text-white p-12">
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="bg-blue-500 p-3 rounded-xl">
                                <GraduationCap size={32} />
                            </div>

                            <div>
                                <h1 className="text-3xl font-bold tracking-wide">
                                    Timora
                                </h1>
                                <p className="text-blue-200 text-sm">
                                    Smart Timetable Management
                                </p>
                            </div>
                        </div>

                        <div className="mt-24">
                            <h2 className="text-4xl font-bold leading-tight">
                                Manage Your
                                <br />
                                Academic Schedule
                                <br />
                                Smarter.
                            </h2>

                            <p className="text-blue-200 mt-6 leading-relaxed">
                                A centralized platform for managing faculty,
                                subjects, divisions, workload distribution
                                and automated timetable generation.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-blue-700 pt-6">
                        <div className="flex items-center gap-3 text-blue-200">
                            <ShieldCheck size={22} />
                            <p className="text-sm">
                                Simplifying academic scheduling with Timora.
                            </p>
                        </div>
                    </div>
                </div>

                {/* RIGHT SECTION */}
                <div className="p-7 sm:p-12 flex flex-col justify-center">

                    {/* Mobile Logo */}
                    <div className="flex md:hidden items-center gap-3 mb-10">
                        <div className="bg-blue-700 text-white p-3 rounded-xl">
                            <GraduationCap size={28} />
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">
                                Timora
                            </h1>
                            <p className="text-xs text-slate-500">
                                Smart Timetable Management
                            </p>
                        </div>
                    </div>

                    <div className="mb-8">
                        <p className="text-blue-700 text-sm font-bold tracking-wider">
                            WELCOME BACK
                        </p>

                        <h2 className="text-3xl font-bold text-slate-900 mt-2">
                            Sign in to Timora
                        </h2>

                        <p className="text-slate-500 mt-2">
                            Enter your account details to continue.
                        </p>
                    </div>

                    {/* ROLE SELECTION */}
                    <div className="mb-6">
                        <label className="block text-sm font-semibold text-slate-700 mb-3">
                            Login as
                        </label>

                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setRole("Admin")}
                                className={`flex items-center justify-center gap-2 py-3 rounded-xl border font-semibold transition ${role === "Admin"
                                        ? "bg-blue-50 border-blue-600 text-blue-700"
                                        : "border-slate-200 text-slate-500 hover:bg-slate-50"
                                    }`}
                            >
                                <ShieldCheck size={19} />
                                Admin
                            </button>

                            <button
                                type="button"
                                onClick={() => setRole("Teacher")}
                                className={`flex items-center justify-center gap-2 py-3 rounded-xl border font-semibold transition ${role === "Teacher"
                                        ? "bg-blue-50 border-blue-600 text-blue-700"
                                        : "border-slate-200 text-slate-500 hover:bg-slate-50"
                                    }`}
                            >
                                <UserRound size={19} />
                                Teacher
                            </button>
                        </div>
                    </div>

                    {/* LOGIN FORM */}
                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* EMAIL */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    className="w-full border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                                    required
                                />
                            </div>
                        </div>

                        {/* PASSWORD */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Password
                            </label>

                            <div className="relative">
                                <Lock
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    className="w-full border border-slate-200 rounded-xl py-3.5 pl-12 pr-12 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-700"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? (
                                        <EyeOff size={19} />
                                    ) : (
                                        <Eye size={19} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* REMEMBER AND FORGOT PASSWORD */}
                        <div className="flex items-center justify-between gap-3 text-sm">
                            <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="w-4 h-4 accent-blue-700"
                                />
                                Remember me
                            </label>

                            <button
                                type="button"
                                onClick={handleForgotPassword}
                                className="text-blue-700 font-semibold hover:underline"
                            >
                                Forgot password?
                            </button>
                        </div>

                        {/* ERROR MESSAGE */}
                        {error && (
                            <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                                {error}
                            </p>
                        )}

                        {/* LOGIN BUTTON */}
                        <button
                            type="submit"
                            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-100 transition"
                        >
                            Sign In
                            <ArrowRight size={19} />
                        </button>
                    </form>

                    <p className="text-center text-xs text-slate-400 mt-8">
                        © 2026 Timora. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Login;
