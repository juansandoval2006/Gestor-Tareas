import { useState } from "react";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { googleProvider, auth } from "../services/firebaseConfig";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaGoogle } from "react-icons/fa";
import "../styles/Auth.css";

export const Login = () => {

    const [correo, setCorreo] = useState("");
    const [clave, setClave] = useState("");
    const irA = useNavigate();

    // Login con la cuenta de Google
    const iniciarConGoogle = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
            irA("/dashboard");
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "No se pudo iniciar con Google"
            });
        }
    };

    // Login normal con correo y clave
    const iniciarSesion = async () => {

        if (!correo || !clave) {
            Swal.fire({
                icon: "warning",
                title: "Faltan datos",
                text: "Escribe tu correo y tu contraseña para continuar."
            });
            return;
        }

        try {
            await signInWithEmailAndPassword(auth, correo, clave);

            Swal.fire({
                icon: "success",
                title: "Hola de nuevo",
                text: "Sesión iniciada correctamente."
            });

            irA("/dashboard");

        } catch (error) {

            console.error(error);

            Swal.fire({
                icon: "error",
                title: "No pudimos ingresar",
                text: "Revisa tu correo o tu contraseña."
            });
        }
    };

    return (

        <div className="pantalla-acceso">

            <div className="tarjeta-panel tarjeta-acceso">

                <h1 className="titulo-acceso">TareaFácil</h1>

                <form className="formulario-acceso" onSubmit={(e) => e.preventDefault()}>

                    <label><FaEnvelope /> Correo</label>

                    <input
                        type="email"
                        placeholder="tucorreo@ejemplo.com"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                    />

                    <label><FaLock /> Contraseña</label>

                    <input
                        type="password"
                        placeholder="Escribe tu contraseña"
                        value={clave}
                        onChange={(e) => setClave(e.target.value)}
                    />

                    <button type="button" className="boton-principal" onClick={iniciarSesion}>
                        Entrar
                    </button>

                    <button type="button" className="boton-secundario" onClick={iniciarConGoogle}>
                        <FaGoogle /> Entrar con Google
                    </button>

                </form>

                <div className="enlaces-acceso">
                    <Link to="/register">Quiero registrarme</Link>
                    <Link to="/password">Olvidé mi contraseña</Link>
                </div>

            </div>

        </div>
    );
};
