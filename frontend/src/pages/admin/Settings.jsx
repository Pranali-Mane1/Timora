
import { useEffect, useState } from "react";
import {
    Settings as SettingsIcon,
    User,
    Bell,
    Save,
    RotateCcw,
} from "lucide-react";
import AdminLayout from "../../layouts/AdminLayout";

const defaultSettings = {
    name: "Timora Admin",
    email: "admin@timora.com",
    department: "Computer Engineering",
    institution: "NMIET",
    notifications: true,
    emailNotifications: false,
    theme: "Light",
};

function Settings() {
    const [settings, setSettings] = useState(() => {
        try {
            const saved = localStorage.getItem("timoraSettings");
            return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
        } catch {
            return defaultSettings;
        }
    });

    const [message, setMessage] = useState("");

    useEffect(() => {
        // Settings are saved when the user clicks Save Changes.
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setSettings((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));

        setMessage("");
    };

    const handleSave = (e) => {
        e.preventDefault();

        localStorage.setItem("timoraSettings", JSON.stringify(settings));
        setMessage("Settings saved successfully!");
    };

    const handleReset = () => {
        if (window.confirm("Reset all settings to default values?")) {
            setSettings(defaultSettings);
            localStorage.setItem(
                "timoraSettings",
                JSON.stringify(defaultSettings)
            );
            setMessage("Settings restored to default.");
        }
    };

    return (
        <AdminLayout>
            <div className="space-y-6 max-w-4xl">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">
                        Settings
                    </h2>
                    <p className="text-slate-500 mt-1">
                        Manage your profile and application preferences.
                    </p>
                </div>

                <form onSubmit={handleSave} className="space-y-6">
                    <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-blue-50 text-blue-700 p-3 rounded-xl">
                                <User size={22} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-slate-800">
                                    Admin Profile
                                </h3>
                                <p className="text-sm text-slate-500">
                                    Update your account information.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Full Name
                                </label>
                                <input
                                    name="name"
                                    value={settings.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={settings.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Department
                                </label>
                                <input
                                    name="department"
                                    value={settings.department}
                                    onChange={handleChange}
                                    className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Institution
                                </label>
                                <input
                                    name="institution"
                                    value={settings.institution}
                                    onChange={handleChange}
                                    className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>
                    </section>

                    <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="bg-blue-50 text-blue-700 p-3 rounded-xl">
                                <Bell size={22} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-slate-800">
                                    Notifications
                                </h3>
                                <p className="text-sm text-slate-500">
                                    Manage notification preferences.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-5">
                            <label className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="font-medium text-slate-800">
                                        Application Notifications
                                    </p>
                                    <p className="text-sm text-slate-500">
                                        Enable notifications inside Timora.
                                    </p>
                                </div>

                                <input
                                    type="checkbox"
                                    name="notifications"
                                    checked={settings.notifications}
                                    onChange={handleChange}
                                    className="w-5 h-5 accent-blue-700"
                                />
                            </label>

                            <label className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="font-medium text-slate-800">
                                        Email Notifications
                                    </p>
                                    <p className="text-sm text-slate-500">
                                        Enable email notification preference.
                                    </p>
                                </div>

                                <input
                                    type="checkbox"
                                    name="emailNotifications"
                                    checked={settings.emailNotifications}
                                    onChange={handleChange}
                                    className="w-5 h-5 accent-blue-700"
                                />
                            </label>
                        </div>
                    </section>

                    <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="bg-blue-50 text-blue-700 p-3 rounded-xl">
                                <SettingsIcon size={22} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-slate-800">
                                    Appearance
                                </h3>
                                <p className="text-sm text-slate-500">
                                    Choose your preferred appearance.
                                </p>
                            </div>
                        </div>

                        <label className="block text-sm font-medium mb-2">
                            Theme
                        </label>

                        <select
                            name="theme"
                            value={settings.theme}
                            onChange={handleChange}
                            className="w-full md:w-1/2 border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="Light">Light</option>
                            <option value="Dark">Dark (preference only)</option>
                        </select>
                    </section>

                    {message && (
                        <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl">
                            {message}
                        </div>
                    )}

                    <div className="flex flex-wrap gap-3">
                        <button
                            type="submit"
                            className="flex items-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-xl hover:bg-blue-800"
                        >
                            <Save size={18} />
                            Save Changes
                        </button>

                        <button
                            type="button"
                            onClick={handleReset}
                            className="flex items-center gap-2 bg-slate-100 text-slate-700 px-6 py-3 rounded-xl hover:bg-slate-200"
                        >
                            <RotateCcw size={18} />
                            Reset Defaults
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}

export default Settings;
