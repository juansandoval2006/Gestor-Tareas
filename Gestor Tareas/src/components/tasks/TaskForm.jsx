import { useState } from "react";
import Swal from "sweetalert2";
import { FaPlus } from "react-icons/fa";

// Formulario para crear una tarea nueva
export const TaskForm = ({ onCreate }) => {

    const [nombre, setNombre] = useState("");
    const [detalle, setDetalle] = useState("");
    const [minutos, setMinutos] = useState("");

    const crearTarea = (e) => {

        e.preventDefault();

        if (!nombre.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Ponle un nombre a la tarea"
            });
            return;
        }

        onCreate({
            title: nombre,
            description: detalle,
            estimatedTime: Number(minutos)
        });

        // Limpiamos el formulario despues de crear
        setNombre("");
        setDetalle("");
        setMinutos("");
    };

    return (

        <form className="formulario-acceso" onSubmit={crearTarea}>

            <input
                type="text"
                placeholder="¿Qué tarea vas a hacer?"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />

            <input
                type="text"
                placeholder="Cuéntanos un poco más (opcional)"
                value={detalle}
                onChange={(e) => setDetalle(e.target.value)}
            />

            <input
                type="number"
                placeholder="¿Cuántos minutos crees que te tome?"
                value={minutos}
                onChange={(e) => setMinutos(e.target.value)}
            />

            <button type="submit" className="boton-principal">
                <FaPlus /> Agregar tarea
            </button>

        </form>
    );
};
