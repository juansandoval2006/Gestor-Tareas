import { useState } from "react";
import { Link } from "react-router-dom";
import { sendPasswordResetEmail } from "firebase/auth";
import Swal from "sweetalert2";
import { auth } from "../services/firebaseConfig";
import { FaEnvelope } from "react-icons/fa";
import "../styles/Auth.css";

export const Password = () => {

    const [correo, setCorreo] = useState("");

    // Envia el correo de recuperacion usando firebase auth
    const enviarCorreoDeRecuperacion = async (e) => {

        e.preventDefault();

        if (!correo.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Escribe tu correo",
                text: "Necesitamos tu correo para poder ayudarte."
            });
            return;
        }

        try {
            await sendPasswordResetEmail(auth, correo);

            Swal.fire({
                icon: "success",
                title: "Correo enviado",
                text: "Revisa tu bandeja de entrada para cambiar tu contraseña."
            });

            setCorreo("");

        } catch (error) {

            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Algo salió mal",
                text: "No se pudo enviar el correo de recuperación."
            });
        }
    };

    return (

        <div className="pantalla-acceso">

            <div className="tarjeta-panel tarjeta-acceso">

                <h1 className="titulo-acceso">Recuperar contraseña</h1>

                <p className="subtitulo-acceso">
                    Escribe el correo de tu cuenta y te mandamos un enlace para crear una contraseña nueva.
                </p>

                <form className="formulario-acceso" onSubmit={enviarCorreoDeRecuperacion}>

                    <label><FaEnvelope /> Correo</label>

                    <input
                        type="email"
                        placeholder="tucorreo@ejemplo.com"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                    />

                    <button type="submit" className="boton-principal">
                        Enviar enlace
                    </button>

                </form>

                <div className="enlaces-acceso">
                    <Link to="/login">Volver a iniciar sesión</Link>
                </div>

            </div>

        </div>
    );
};
