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

    if (!stats) return <p>Loading dashboard...</p>;

    return (
        <div className="container mx-auto px-6 py-16 space-y-10">
            <h1 className="text-4xl font-heading font-bold">Codes Dashboard</h1>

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
