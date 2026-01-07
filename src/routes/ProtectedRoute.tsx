import { Navigate } from "react-router-dom";

type Props = {
    children: React.ReactNode;
};

export const ProtectedRoute = ({ children }: Props) => {
    const hasAccess = localStorage.getItem("admin_access") === "true";
    const expiresAt = Number(localStorage.getItem("admin_access_expires"));

    const isExpired = !expiresAt || Date.now() > expiresAt;

    if (!hasAccess || isExpired) {
        localStorage.removeItem("admin_access");
        localStorage.removeItem("admin_access_expires");

        return <Navigate to="/admin/access" replace />;
    }

    return <>{children}</>;
};
