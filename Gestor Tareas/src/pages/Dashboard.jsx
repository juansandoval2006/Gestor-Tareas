import { useTasks } from '../hooks/useTasks';
import { TaskForm } from '../components/tasks/TaskForm';
import { TaskAccordion } from '../components/tasks/TaskAccordion';
import { ProductivitySummary } from '../components/reports/ProductivitySummary';
import { ProductivityCards } from '../components/reports/ProductivityCards';
import { ReportExport } from '../components/reports/ReportExport';
import { ExcelExport } from '../components/reports/ExcelExport';
import { PdfExport } from '../components/reports/PdfExport';
import Swal from 'sweetalert2';
import "../styles/Auth.css";

export const Dashboard = () => {

    const {
        tasks,
        addTask,
        updateTask,
        deleteTask,
        archiveTask,
        addComment,
        startTimer,
        pauseTimer,
        addAttachment,
        toggleTaskStatus
    } = useTasks();

    // Solo mostramos las tareas que no estan archivadas
    const tareasActivas = tasks.filter(tarea => !tarea.archived);

    // Pregunta antes de borrar una tarea
    const confirmarBorrado = (idTarea) => {
        Swal.fire({
            title: "¿Seguro que quieres eliminarla?",
            text: "Esta acción no se puede deshacer.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar"
        }).then(resultado => {
            if (resultado.isConfirmed) {
                deleteTask(idTarea);
            }
        });
    };

    // Archiva la tarea y avisa con una alerta
    const guardarEnArchivadas = (idTarea) => {
        archiveTask(idTarea);
        Swal.fire({
            icon: "success",
            title: "Tarea enviada al archivo"
        });
    };

    return (
        <div className="tarjeta-panel contenedor-app">

            <div className="encabezado-panel">
                <h1>Mi lista de tareas</h1>
                <p>Organiza tu día y controla cuánto tiempo le dedicas a cada cosa</p>
            </div>

            <ProductivityCards tasks={tasks} />

            <ProductivitySummary tasks={tasks} />

            <div className="acciones-panel">
                <ReportExport />
                <ExcelExport />
                <PdfExport />
            </div>

            <TaskForm onCreate={addTask} />

            {tareasActivas.map(tarea => (
                <TaskAccordion
                    key={tarea.id}
                    task={tarea}
                    onDelete={confirmarBorrado}
                    onArchive={guardarEnArchivadas}
                    onUpdate={updateTask}
                    onAddComment={addComment}
                    onStartTimer={startTimer}
                    onPauseTimer={pauseTimer}
                    onAddAttachment={addAttachment}
                    onToggleStatus={toggleTaskStatus}
                />
            ))}

        </div>
    );
};
