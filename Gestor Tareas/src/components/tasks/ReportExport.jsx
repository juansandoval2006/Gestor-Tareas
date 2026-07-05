import { CSVLink } from "react-csv";
import { useTasks } from "../../hooks/useTasks";

// Version vieja del boton de exportar, la dejo por si la vuelvo a necesitar
export const ReportExport = () => {

    const { tasks } = useTasks();

    const filas = tasks.map(tarea => ({
        "ID de Tarea": tarea.id,
        "Nombre": tarea.title,
        "Estado": tarea.status,
        "Tiempo Invertido (Min)": tarea.timeSpent,
        "Fecha de Creación": tarea.createdAt?.toDate().toLocaleDateString()
    }));

    return (
        <div>
            <h3>Reporte de productividad</h3>
            {tasks.length > 0 ? (
                <CSVLink data={filas} filename={"mis-tareas-reporte.csv"} className="boton-exportar">
                    Descargar reporte
                </CSVLink>
            ) : (
                <p>No hay tareas para exportar todavía.</p>
            )}
        </div>
    );
};
