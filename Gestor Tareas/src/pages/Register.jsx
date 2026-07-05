import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebaseConfig";
import Swal from "sweetalert2";
import { useNavigate, Link } from "react-router-dom";
import { FaEnvelope, FaLock, FaCheckCircle } from "react-icons/fa";
import "../styles/Auth.css";

export const Register = () => {

    const irA = useNavigate();

    const [correo, setCorreo] = useState("");
    const [clave, setClave] = useState("");
    const [confirmarClave, setConfirmarClave] = useState("");

    // Revisa que la clave tenga al menos una mayuscula, un numero y 8 caracteres
    const claveEsSegura = (valor) => {
        return /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(valor);
    };

    const crearCuenta = async () => {

        if (!correo || !clave || !confirmarClave) {
            return Swal.fire({
                icon: "warning",
                title: "Faltan datos por llenar"
            });
        }

        if (clave !== confirmarClave) {
            return Swal.fire({
                icon: "error",
                title: "Las contraseñas no son iguales"
            });
        }

        if (!claveEsSegura(clave)) {
            return Swal.fire({
                icon: "warning",
                title: "Contraseña muy débil",
                text: "Debe tener mínimo 8 caracteres, una mayúscula y un número."
            });
        }

        try {
            await createUserWithEmailAndPassword(auth, correo, clave);

            Swal.fire({
                icon: "success",
                title: "¡Cuenta creada con éxito!"
            });

            irA("/dashboard");

        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "No se pudo crear la cuenta",
                text: error.message
            });
        }
    };

    return (

        <div className="pantalla-acceso">

            <div className="tarjeta-panel tarjeta-acceso">

                <h1 className="titulo-acceso">Crear cuenta nueva</h1>

                <form className="formulario-acceso">

                    <label><FaEnvelope /> Correo</label>

                    <input
                        type="email"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                    />

                    <label><FaLock /> Contraseña</label>

                    <input
                        type="password"
                        value={clave}
                        onChange={(e) => setClave(e.target.value)}
                    />

                    <label><FaCheckCircle /> Confirmar contraseña</label>

                    <input
                        type="password"
                        value={confirmarClave}
                        onChange={(e) => setConfirmarClave(e.target.value)}
                    />

                    <button type="button" className="boton-principal" onClick={crearCuenta}>
                        Registrarme
                    </button>

                </form>

                <div className="enlaces-acceso">
                    <Link to="/login">Ya tengo una cuenta</Link>
                </div>

            </div>

        </div>
    );
};
