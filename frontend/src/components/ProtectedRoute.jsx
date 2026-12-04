
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, allowedRole }) {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/" replace />;
    }

    if (allowedRole && user.role !== allowedRole) {
        return (
            <Navigate
                to={user.role === "Admin" ? "/admin" : "/teacher"}
                replace
            />
        );
    }

    return children;
}

export default ProtectedRoute;
