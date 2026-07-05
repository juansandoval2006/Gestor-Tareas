import { useEffect, useState } from "react";
import { FaStopwatch } from "react-icons/fa";

// Muestra el tiempo invertido en la tarea, y lo actualiza si el timer esta activo
export const TimerDisplay = ({ task }) => {

    const [segundos, setSegundos] = useState(task.timeSpent || 0);

    useEffect(() => {

        let intervalo;

        if (task.timerRunning && task.startedAt) {

            intervalo = setInterval(() => {

                const inicio = new Date(task.startedAt);
                const ahora = new Date();
                const transcurrido = Math.floor((ahora - inicio) / 1000);

                setSegundos(task.timeSpent + transcurrido);

            }, 1000);

        } else {
            setSegundos(task.timeSpent || 0);
        }

        return () => clearInterval(intervalo);

    }, [task]);

    // Convertimos los segundos a formato hh:mm:ss
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segsRestantes = segundos % 60;

    return (
        <h4>
            <FaStopwatch /> Tiempo invertido: {" "}
            {horas.toString().padStart(2, "0")}:
            {minutos.toString().padStart(2, "0")}:
            {segsRestantes.toString().padStart(2, "0")}
        </h4>
    );
};
