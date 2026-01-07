import { useEffect, useState } from "react";
import { getDashboardStats } from "@/services/dashboard.service";
import { StatCard } from "@/components/StatCard";
import { CodesTable } from "@/components/CodesTable";
import { deleteAuthCode } from "@/services/authCodes.service";

export const DashboardPage = () => {
    const [stats, setStats] = useState<any>(null);

    useEffect(() => {
        getDashboardStats().then(setStats);
    }, []);

    const loadStats = async () => {
        const data = await getDashboardStats();
        setStats(data);
    };

    useEffect(() => {
        loadStats();
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this code?")) return;
        await deleteAuthCode(id);
        loadStats();
    };

    const logout = () => {
        localStorage.removeItem("admin_access");
        localStorage.removeItem("admin_access_expires");
        window.location.href = "/";
    };

    if (!stats) return <p>Loading dashboard...</p>;

    return (
        <div className="container mx-auto px-6 py-16 space-y-10">
            <div className="flex flex-col md:flex-row justify-between gap-5">
                <h1 className="text-4xl font-heading font-bold">Codes Dashboard</h1>
                <button onClick={logout} className="flex mx-auto w-20 md:mx-0 items-center justify-center text-white bg-red-500 hover:rounded-md px-4 py-2 transition-all duratio-300">
                    Logout
                </button>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
                <StatCard title="Total Codes" value={stats.total} />
                <StatCard title="Used Codes" value={stats.used} />
                <StatCard title="Available Codes" value={stats.available} />
                <StatCard title="Usage %" value={`${stats.usagePercent}%`} />
            </div>

            <CodesTable codes={stats.codes} onDelete={handleDelete} />
        </div>
    );
};
