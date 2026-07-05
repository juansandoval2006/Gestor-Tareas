# TareaFácil

Proyecto hecho en React + Vite para gestionar tareas personales, con
autenticación de usuarios (Firebase Auth), guardado de tareas en tiempo
real (Firestore) y subida de archivos adjuntos con Cloudinary.

## ¿Qué puedo hacer en la app?

- Crear una cuenta o iniciar sesión (con correo o con Google).
- Crear, editar, archivar y eliminar tareas.
- Marcar tareas como completadas o pendientes.
- Llevar el tiempo invertido en cada tarea con un cronómetro.
- Agregar comentarios y archivos adjuntos a cada tarea.
- Exportar un reporte de productividad en CSV, Excel o PDF.

## Cómo correr el proyecto

1. Instalar las dependencias:

   ```
   npm install
   ```

2. Levantar el servidor de desarrollo:

   ```
   npm run dev
   ```

3. Abrir la URL que muestra la terminal (normalmente `http://localhost:5173`).

## Variables de entorno

El proyecto necesita un archivo `.env` con las claves de Firebase y
Cloudinary (ya viene incluido en este entregable con las claves del
proyecto).
