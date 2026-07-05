import * as XLSX from "xlsx";
import { useTasks } from "../../hooks/useTasks";
import { FaFileExcel } from "react-icons/fa";

// Boton que arma un archivo excel con las tareas del usuario
export const ExcelExport = () => {

    const { tasks } = useTasks();

    const descargarExcel = () => {

        const filas = tasks.map(tarea => ({
            ID: tarea.id,
            Nombre: tarea.title,
            Estado: tarea.status,
            TiempoInvertido: tarea.timeSpent || 0,
            TiempoEstimado: tarea.estimatedTime || 0
        }));

        const hoja = XLSX.utils.json_to_sheet(filas);
        const libro = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(libro, hoja, "Tareas");

        XLSX.writeFile(libro, "reporte-productividad.xlsx");
    };

    return (
        <button className="boton-secundario" onClick={descargarExcel}>
            <FaFileExcel /> Excel
        </button>
    );
};
