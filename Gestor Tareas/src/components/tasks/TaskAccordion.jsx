import { useState } from "react";
import Swal from "sweetalert2";
import { CommentSection } from "./CommentSection";
import { TimerDisplay } from "./TimerDisplay";
import { AttachmentSection } from "./AttachmentSection";
import {
    FaChevronDown,
    FaChevronUp,
    FaCheckCircle,
    FaClock,
    FaPlay,
    FaPause,
    FaEdit,
    FaArchive,
    FaTrashAlt,
    FaSave
} from "react-icons/fa";
import '../../styles/tasks.css';

// Tarjeta de una tarea, se abre y se cierra como un acordeon
export const TaskAccordion = ({
    task,
    onDelete,
    onArchive,
    onUpdate,
    onAddComment,
    onStartTimer,
    onPauseTimer,
    onAddAttachment,
    onToggleStatus
}) => {

    const [abierta, setAbierta] = useState(false);
    const [editando, setEditando] = useState(false);

    const [nombre, setNombre] = useState(task.title);
    const [detalle, setDetalle] = useState(task.description);
    const [minutos, setMinutos] = useState(task.estimatedTime);

    const estaCompletada = task.status === "completed";

    // Guarda los cambios que hizo el usuario al editar
    const guardarCambios = async () => {

        if (!nombre.trim()) {
            Swal.fire({
                icon: "warning",
                title: "El nombre no puede quedar vacío"
            });
            return;
        }

        try {

            await onUpdate(task.id, {
                title: nombre,
                description: detalle,
                estimatedTime: Number(minutos),
                updatedAt: new Date()
            });

            setEditando(false);

            Swal.fire({
                icon: "success",
                title: "Tarea actualizada"
            });

        } catch {
            Swal.fire({
                icon: "error",
                title: "No se pudo actualizar la tarea"
            });
        }
    };

    return (

        <div className="tarjeta-panel tarjeta-tarea">

            <div className="cabecera-tarea" onClick={() => setAbierta(!abierta)}>

                <h3 className="titulo-tarea">{task.title}</h3>

                <span className="icono-flecha">
                    {abierta ? <FaChevronUp /> : <FaChevronDown />}
                </span>

            </div>

            {abierta && (
                <div className="contenido-tarea">

                    {editando ? (

                        <div className="formulario-edicion">

                            <input
                                className="input-tarea"
                                type="text"
                                value={nombre}
                                onChange={(e) => setNombre(e.target.value)}
                            />

                            <input
                                className="input-tarea"
                                type="text"
                                value={detalle}
                                onChange={(e) => setDetalle(e.target.value)}
                            />

                            <input
                                className="input-tarea"
                                type="number"
                                value={minutos}
                                onChange={(e) => setMinutos(e.target.value)}
                            />

                            <button className="boton-principal" onClick={guardarCambios}>
                                <FaSave /> Guardar cambios
                            </button>
                        </div>

                    ) : (

                        <>
                            <p className="descripcion-tarea">{task.description}</p>

                            <div className="meta-tarea">

                                <span>
                                    <FaClock /> Tiempo estimado: {task.estimatedTime} min
                                </span>

                                <div className={
                                    estaCompletada
                                        ? "etiqueta-estado estado-completado"
                                        : "etiqueta-estado estado-pendiente"
                                }>
                                    {estaCompletada
                                        ? (<><FaCheckCircle /> Completada</>)
                                        : (<><FaClock /> Pendiente</>)
                                    }
                                </div>

                            </div>

                            <div className="temporizador-tarea">
                                <TimerDisplay task={task} />
                            </div>

                            <div className="acciones-tarea">

                                <button
                                    className={estaCompletada ? "boton-secundario" : "boton-principal"}
                                    onClick={() => onToggleStatus(task.id, task.status)}
                                >
                                    {estaCompletada ? "Reabrir tarea" : "Marcar como lista"}
                                </button>

                                {task.timerRunning ? (
                                    <button className="boton-secundario" onClick={() => onPauseTimer(task.id)}>
                                        <FaPause /> Pausar
                                    </button>
                                ) : (
                                    <button className="boton-principal" onClick={() => onStartTimer(task.id)}>
                                        <FaPlay /> Iniciar
                                    </button>
                                )}

                            </div>

                            <div className="seccion-tarea">
                                <CommentSection
                                    comments={task.comments}
                                    onAddComment={(texto) => onAddComment(task.id, texto)}
                                />
                            </div>

                            <div className="acciones-tarea">

                                <button className="boton-secundario" onClick={() => setEditando(true)}>
                                    <FaEdit /> Editar
                                </button>

                                <button className="boton-secundario" onClick={() => onArchive(task.id)}>
                                    <FaArchive /> Archivar
                                </button>

                                <button className="boton-principal" onClick={() => onDelete(task.id)}>
                                    <FaTrashAlt /> Eliminar
                                </button>
                            </div>

                            <div className="seccion-tarea">
                                <AttachmentSection
                                    attachments={task.attachments}
                                    onUpload={(archivo) => onAddAttachment(task.id, archivo)}
                                />
                            </div>

                        </>
                    )}

                </div>
            )}

        </div>
    );
};
