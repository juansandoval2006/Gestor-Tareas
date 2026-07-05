import { useState, useEffect } from 'react';
import { collection, query, onSnapshot, addDoc, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../services/firebaseConfig';
import { uploadFileToCloudinary } from '../services/cloudinaryConfig';
import { useAuth } from '../context/AuthContext';
import { v4 as uuidv4 } from "uuid";

// Hook que maneja todo lo relacionado con las tareas del usuario
export const useTasks = () => {
    const [tasks, setTasks] = useState([]);
    const { currentUser } = useAuth();

    useEffect(() => {
        if (!currentUser) return;

        // Escuchamos en tiempo real la coleccion de tareas del usuario
        const refTareas = collection(db, `users/${currentUser.uid}/tasks`);
        const consulta = query(refTareas);

        const detenerEscucha = onSnapshot(consulta, (snapshot) => {
            const listaTareas = snapshot.docs.map(item => ({
                id: item.id,
                ...item.data()
            }));
            setTasks(listaTareas);
        });

        return () => detenerEscucha();
    }, [currentUser]);

    // Crea una tarea nueva en firestore
    const addTask = async (nuevaTarea) => {

        const refTareas = collection(db, `users/${currentUser.uid}/tasks`);

        await addDoc(refTareas, {
            uuid: uuidv4(),
            title: nuevaTarea.title,
            description: nuevaTarea.description || "",
            estimatedTime: nuevaTarea.estimatedTime || 0,
            timeSpent: 0,
            timerRunning: false,
            startedAt: null,
            comments: [],
            status: "pending",
            archived: false,
            createdAt: new Date(),
            updatedAt: new Date()
        });
    };

    // Actualiza campos puntuales de una tarea
    const updateTask = async (idTarea, datosNuevos) => {
        const refTarea = doc(db, `users/${currentUser.uid}/tasks`, idTarea);
        await updateDoc(refTarea, datosNuevos);
    };

    // Cambia entre pendiente y completada
    const toggleTaskStatus = async (idTarea, estadoActual) => {

        const refTarea = doc(db, `users/${currentUser.uid}/tasks`, idTarea);

        await updateDoc(refTarea, {
            status: estadoActual === "completed" ? "pending" : "completed",
            completedAt: estadoActual === "completed" ? null : new Date(),
            updatedAt: new Date()
        });
    };

    // Borra la tarea de firestore
    const deleteTask = async (idTarea) => {
        const refTarea = doc(db, `users/${currentUser.uid}/tasks`, idTarea);
        await deleteDoc(refTarea);
    };

    // Marca la tarea como archivada (no se borra, solo se oculta)
    const archiveTask = async (idTarea) => {

        const refTarea = doc(db, `users/${currentUser.uid}/tasks`, idTarea);

        await updateDoc(refTarea, {
            archived: true,
            updatedAt: new Date()
        });
    };

    // Agrega un comentario nuevo dentro del arreglo de comentarios
    const addComment = async (idTarea, textoComentario) => {

        const tareaActual = tasks.find(item => item.id === idTarea);

        if (!tareaActual) return;

        const refTarea = doc(db, `users/${currentUser.uid}/tasks`, idTarea);

        const comentarioNuevo = {
            id: crypto.randomUUID(),
            text: textoComentario,
            createdAt: new Date().toISOString()
        };

        await updateDoc(refTarea, {
            comments: [...(tareaActual.comments || []), comentarioNuevo]
        });
    };

    // Arranca el cronometro de la tarea
    const startTimer = async (idTarea) => {

        const refTarea = doc(db, `users/${currentUser.uid}/tasks`, idTarea);

        await updateDoc(refTarea, {
            timerRunning: true,
            startedAt: new Date().toISOString()
        });
    };

    // Pausa el cronometro y suma el tiempo que paso
    const pauseTimer = async (idTarea) => {

        const tareaActual = tasks.find(item => item.id === idTarea);

        if (!tareaActual) return;

        const ahora = new Date();
        const inicio = new Date(tareaActual.startedAt);
        const segundosPasados = Math.floor((ahora - inicio) / 1000);

        const refTarea = doc(db, `users/${currentUser.uid}/tasks`, idTarea);

        await updateDoc(refTarea, {
            timerRunning: false,
            startedAt: null,
            timeSpent: (tareaActual.timeSpent || 0) + segundosPasados
        });
    };

    // Sube un adjunto a cloudinary y lo guarda en la tarea
    const addAttachment = async (idTarea, archivo) => {

        const archivoSubido = await uploadFileToCloudinary(archivo);

        const tareaActual = tasks.find(item => item.id === idTarea);

        if (!tareaActual) return;

        const refTarea = doc(db, `users/${currentUser.uid}/tasks`, idTarea);

        await updateDoc(refTarea, {
            attachments: [...(tareaActual.attachments || []), archivoSubido],
            updatedAt: new Date()
        });
    };

    return {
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
    };
};
