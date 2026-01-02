import { deleteAuthCode } from "@/services/authCodes.service";

export const CodesTable = ({ codes, onDelete }: any) => (
    <div className="overflow-x-auto bg-white border border-gray-200 rounded-2xl">
        <table className="w-full text-sm">
            <thead className="bg-gray-50">
                <tr>
                    <th className="px-4 py-3">Code</th>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Created</th>
                    <th className="px-4 py-3">Used At</th>
                    <th className="px-4 py-3">Actions</th>
                </tr>
            </thead>

            <tbody>
                {codes.map((c: any) => (
                    <tr key={c.id} className="border-t">
                        <td className="px-4 py-3 font-mono">{c.code}</td>
                        <td className="px-4 py-3">{c.product_name}</td>
                        <td className="px-4 py-3">{c.category}</td>

                        <td className="px-4 py-3">
                            {c.is_used ? (
                                <span className="text-red-600 font-semibold">Used</span>
                            ) : (
                                <span className="text-green-600 font-semibold">Available</span>
                            )}
                        </td>

                        <td className="px-4 py-3">
                            {new Date(c.created_at).toLocaleDateString()}
                        </td>

                        <td className="px-4 py-3">
                            {c.used_at ? new Date(c.used_at).toLocaleString() : "-"}
                        </td>

                        <td className="px-4 py-3">
                            <button
                                onClick={() => onDelete(c.id)}
                                className="text-red-600 hover:underline"
                            >
                                Remove
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);
