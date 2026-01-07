import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const AdminAccessPage = () => {
    const [key, setKey] = useState("");
    const navigate = useNavigate();

    const handleSubmit = () => {
        if (key === import.meta.env.VITE_ADMIN_SECRET) {
            const ONE_HOUR = 1000 * 60 * 60;

            localStorage.setItem("admin_access", "true");
            localStorage.setItem(
                "admin_access_expires",
                String(Date.now() + ONE_HOUR)
            );

            navigate("/admin/codes");
        } else {
            alert("Access denied");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="w-full max-w-sm bg-white border p-6 space-y-4">
                <h1 className="text-xl font-bold">Restricted Area</h1>

                <input
                    type="password"
                    placeholder="Access key"
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    className="w-full border px-4 py-2"
                />

                <button
                    onClick={handleSubmit}
                    className="w-full bg-purple-600 text-white py-2 font-semibold"
                >
                    Enter
                </button>
            </div>
        </div>
    );
};
