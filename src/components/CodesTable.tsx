export const CodesTable = ({
    codes,
    page,
    totalPages,
    onPageChange,
    selectedIds,
    setSelectedIds,
    selectAllGlobal,
    setSelectAllGlobal
}: any) => {

    const allPageSelected =
        codes.length > 0 && codes.every(c => selectedIds.has(c.id));

    const togglePage = () => {
        const newSet = new Set(selectedIds);

        if (allPageSelected) {
            codes.forEach(c => newSet.delete(c.id));
        } else {
            codes.forEach(c => newSet.add(c.id));
        }

        setSelectedIds(newSet);
    };

    return (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
            {/* Bulk bar */}
            <div className="flex items-center gap-4 px-4 py-3 border-b bg-gray-50">
                <input
                    type="checkbox"
                    checked={selectAllGlobal}
                    onChange={() => {
                        setSelectAllGlobal(!selectAllGlobal);
                        setSelectedIds(new Set());
                    }}
                />

                <span className="text-sm text-gray-600">
                    {selectAllGlobal
                        ? "All rows selected (all pages)"
                        : `${selectedIds.size} selected`}
                </span>

                {!selectAllGlobal && selectedIds.size > 0 && (
                    <button
                        onClick={() => setSelectAllGlobal(true)}
                        className="text-purple-600 text-sm hover:underline"
                    >
                        Select all pages
                    </button>
                )}
            </div>

            <div className="max-h-[500px] overflow-y-auto">
                <table className="w-full text-sm">
                    <thead className="sticky top-0 bg-white border-b">
                        <tr className="text-gray-500">
                            <th className="px-4 py-3">
                                <input
                                    type="checkbox"
                                    checked={allPageSelected}
                                    onChange={togglePage}
                                />
                            </th>
                            <th className="px-4 py-3">Code</th>
                            <th className="px-4 py-3">Product</th>
                            <th className="px-4 py-3">Category</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Created</th>
                            <th className="px-4 py-3">Used</th>
                        </tr>
                    </thead>

                    <tbody>
                        {codes.map((c: any) => {
                            const checked = selectedIds.has(c.id);

                            return (
                                <tr
                                    key={c.id}
                                    className={`border-b hover:bg-gray-50 ${checked && "bg-purple-50"
                                        }`}
                                >
                                    <td className="px-4 py-3">
                                        <input
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() => {
                                                const set = new Set(selectedIds);
                                                checked ? set.delete(c.id) : set.add(c.id);
                                                setSelectedIds(set);
                                            }}
                                        />
                                    </td>

                                    <td className="px-4 py-3 font-mono text-xs">
                                        {c.code}
                                    </td>
                                    <td className="px-4 py-3">{c.product_name}</td>
                                    <td className="px-4 py-3">{c.category}</td>

                                    <td className="px-4 py-3">
                                        <span
                                            className={`px-2 py-1 rounded-full text-xs font-medium ${c.is_used
                                                    ? "bg-red-100 text-red-700"
                                                    : "bg-green-100 text-green-700"
                                                }`}
                                        >
                                            {c.is_used ? "Used" : "Available"}
                                        </span>
                                    </td>

                                    <td className="px-4 py-3">
                                        {new Date(c.created_at).toLocaleDateString()}
                                    </td>

                                    <td className="px-4 py-3">
                                        {c.used_at
                                            ? new Date(c.used_at).toLocaleString()
                                            : "-"}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex justify-between items-center px-4 py-3 border-t text-sm">
                <button
                    disabled={page === 1}
                    onClick={() => onPageChange(page - 1)}
                    className="disabled:opacity-40"
                >
                    Previous
                </button>

                <span>
                    Page {page} of {totalPages}
                </span>

                <button
                    disabled={page === totalPages}
                    onClick={() => onPageChange(page + 1)}
                    className="disabled:opacity-40"
                >
                    Next
                </button>
            </div>
        </div>
    );
};
