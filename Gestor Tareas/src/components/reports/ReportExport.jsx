import { CSVLink } from "react-csv";
import { useTasks } from "../../hooks/useTasks";
import { FaFileCsv } from "react-icons/fa";

// Boton para descargar el reporte de tareas en formato CSV
export const ReportExport = () => {

    const { tasks } = useTasks();

    const filas = tasks.map(tarea => ({
        ID: tarea.id,
        Nombre: tarea.title,
        Estado: tarea.status,
        TiempoInvertido: tarea.timeSpent || 0,
        TiempoEstimado: tarea.estimatedTime || 0
    }));

    return (
        <CSVLink data={filas} filename="reporte-productividad.csv" className="boton-secundario">
            <FaFileCsv /> CSV
        </CSVLink>
    );
};
