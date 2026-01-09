import { useEffect, useState } from "react";
import { getDashboardStats, getCodesPaginated } from "@/services/dashboard.service";
import { StatCard } from "@/components/StatCard";
import { CodesTable } from "@/components/CodesTable";
import {
    deleteAuthCode,
    deleteManyAuthCodes,
    deleteAllAuthCodes
} from "@/services/authCodes.service";
import { Loader } from "@/components/Loader";

export const DashboardPage = () => {
    const [stats, setStats] = useState<any>(null);
    const [codes, setCodes] = useState<any[]>([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);

    // 🔥 seleção
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [selectAllGlobal, setSelectAllGlobal] = useState(false);

    const loadData = async () => {
        setLoading(true);
        const statsData = await getDashboardStats();
        const codesData = await getCodesPaginated(page);

        setStats(statsData);
        setCodes(codesData.codes);
        setTotalPages(codesData.totalPages);
        setLoading(false);
    };

    useEffect(() => {
        loadData();
    }, [page]);

    const handleDeleteSelected = async () => {
        if (selectAllGlobal) {
            if (!confirm("Delete ALL codes from database?")) return;
            await deleteAllAuthCodes();
        } else {
            if (!selectedIds.size) return;
            if (!confirm(`Delete ${selectedIds.size} selected codes?`)) return;
            await deleteManyAuthCodes([...selectedIds]);
        }

        setSelectedIds(new Set());
        setSelectAllGlobal(false);
        loadData();
    };

    const logout = () => {
        localStorage.clear();
        window.location.href = "/";
    };

    if (loading || !stats) return <Loader />;

    return (
        <div className="container mx-auto px-6 py-16 space-y-10">
            <div className="flex justify-between items-center">
                <h1 className="text-4xl font-bold">Codes Dashboard</h1>

                <div className="flex gap-3">
                    {(selectedIds.size > 0 || selectAllGlobal) && (
                        <button
                            onClick={handleDeleteSelected}
                            className="bg-red-600 text-white px-4 py-2 rounded-md"
                        >
                            Delete selected
                        </button>
                    )}

                    <button
                        onClick={logout}
                        className="bg-gray-800 text-white px-4 py-2 rounded-md"
                    >
                        Logout
                    </button>
                </div>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
                <StatCard title="Total Codes" value={stats.total} />
                <StatCard title="Used Codes" value={stats.used} />
                <StatCard title="Available Codes" value={stats.available} />
                <StatCard title="Usage %" value={`${stats.usagePercent}%`} />
            </div>

            <CodesTable
                codes={codes}
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
                selectedIds={selectedIds}
                setSelectedIds={setSelectedIds}
                selectAllGlobal={selectAllGlobal}
                setSelectAllGlobal={setSelectAllGlobal}
            />
        </div>
    );
};
