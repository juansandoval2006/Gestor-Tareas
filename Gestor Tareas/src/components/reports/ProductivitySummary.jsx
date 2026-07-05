// Resumen con los totales y las horas invertidas vs las estimadas
export const ProductivitySummary = ({ tasks }) => {

    const totalTareas = tasks.length;

    const tareasCompletadas = tasks.filter(tarea => tarea.status === "completed").length;

    const tareasPendientes = tasks.filter(tarea => tarea.status === "pending").length;

    const tareasArchivadas = tasks.filter(tarea => tarea.archived === true).length;

    // Sumamos el tiempo estimado (esta en minutos, por eso *60)
    const segundosEstimados = tasks.reduce(
        (acumulado, tarea) => acumulado + (tarea.estimatedTime || 0) * 60,
        0
    );

    // Sumamos el tiempo que realmente se invirtio (ya viene en segundos)
    const segundosInvertidos = tasks.reduce(
        (acumulado, tarea) => acumulado + (tarea.timeSpent || 0),
        0
    );

    const horasEstimadas = (segundosEstimados / 3600).toFixed(1);
    const horasInvertidas = (segundosInvertidos / 3600).toFixed(1);
    const diferenciaHoras = (horasInvertidas - horasEstimadas).toFixed(1);

    return (

        <div className="tarjeta-panel" style={{ padding: "20px" }}>

            <h2>Resumen general</h2>

            <p>Total de tareas: {totalTareas}</p>
            <p>Pendientes: {tareasPendientes}</p>
            <p>Completadas: {tareasCompletadas}</p>
            <p>Archivadas: {tareasArchivadas}</p>

            <hr style={{ margin: "10px 0", border: "none", borderTop: "1px dashed var(--color-borde)" }} />

            <p>Tiempo estimado: {horasEstimadas} h</p>
            <p>Tiempo invertido: {horasInvertidas} h</p>
            <p>Diferencia: {diferenciaHoras} h</p>

        </div>
    );
};
