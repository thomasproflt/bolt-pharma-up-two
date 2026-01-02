interface StatCardProps {
    title: string;
    value: number | string;
}

export const StatCard = ({ title, value }: StatCardProps) => (
    <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <p className="text-xs uppercase tracking-[0.3em] text-gray-400">{title}</p>
        <p className="text-3xl font-bold mt-2 text-purple-600">{value}</p>
    </div>
);
