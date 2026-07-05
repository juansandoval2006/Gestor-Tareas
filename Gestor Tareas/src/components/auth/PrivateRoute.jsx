import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// Si no hay usuario logueado, mandamos para el login
export const PrivateRoute = ({ children }) => {

    const { currentUser } = useAuth();

    return currentUser ? children : <Navigate to="/login" />;
};
