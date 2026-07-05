import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useTasks } from "../../hooks/useTasks";
import { FaFilePdf } from "react-icons/fa";

// Boton que genera un PDF con la lista de tareas
export const PdfExport = () => {

    const { tasks } = useTasks();

    const descargarPdf = () => {

        const documento = new jsPDF();

        documento.setFontSize(18);
        documento.text("Reporte de Productividad", 14, 20);

        const filas = tasks.map(tarea => [
            tarea.title,
            tarea.status,
            tarea.estimatedTime || 0,
            tarea.timeSpent || 0
        ]);

        autoTable(documento, {
            startY: 30,
            head: [["Tarea", "Estado", "Tiempo Estimado", "Tiempo Invertido"]],
            body: filas
        });

        documento.save("reporte-productividad.pdf");
    };

    return (
        <button className="boton-secundario" onClick={descargarPdf}>
            <FaFilePdf /> PDF
        </button>
    );
};
