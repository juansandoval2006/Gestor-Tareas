import { createContext, useState, useEffect, useContext } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../services/firebaseConfig.js';

// Contexto para saber quien esta logueado en toda la app
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [usuarioActual, setUsuarioActual] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        // Nos suscribimos a firebase para enterarnos cuando alguien
        // entra o sale de la sesion
        const detenerEscucha = onAuthStateChanged(auth, (usuario) => {
            setUsuarioActual(usuario);
            setCargando(false);
        });

        return () => detenerEscucha();
    }, []);

    return (
        <AuthContext.Provider value={{ currentUser: usuarioActual, loading: cargando }}>
            {!cargando && children}
        </AuthContext.Provider>
    );
};

// Hook chiquito para no repetir useContext en cada pantalla
export const useAuth = () => useContext(AuthContext);
