import { Routes, Route, Navigate } from "react-router-dom";
import { Login } from "../pages/Login";
import { Register } from "../pages/Register";
import { Password } from "../pages/Password";
import { Dashboard } from "../pages/Dashboard";
import { PrivateRoute } from "../components/auth/PrivateRoute";

// Aca se definen todas las rutas de la app
export const AppRouter = () => {
    return (
        <Routes>

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route path="/password" element={<Password />} />

            {/* Esta ruta solo se puede ver si el usuario esta logueado */}
            <Route
                path="/dashboard"
                element={
                    <PrivateRoute>
                        <Dashboard />
                    </PrivateRoute>
                }
            />

            {/* Cualquier otra ruta manda al login */}
            <Route path="*" element={<Navigate to="/login" />} />

        </Routes>
    );
};
