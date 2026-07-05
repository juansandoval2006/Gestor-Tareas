// Funcion para subir archivos (imagenes o pdf) a Cloudinary
export const uploadFileToCloudinary = async (archivo) => {

    const urlSubida = `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/upload`;

    const datosFormulario = new FormData();

    datosFormulario.append("file", archivo);
    datosFormulario.append("upload_preset", import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);

    try {

        const respuesta = await fetch(urlSubida, {
            method: "POST",
            body: datosFormulario
        });

        const datos = await respuesta.json();

        if (!datos.secure_url) {
            throw new Error("Upload failed");
        }

        // Armamos el objeto que despues guardamos en la tarea
        return {
            id: crypto.randomUUID(),
            url: datos.secure_url,
            name: archivo.name,
            type: archivo.type.startsWith("image") ? "image" : "pdf",
            createdAt: new Date().toISOString()
        };

    } catch (error) {

        console.error(error);
        throw error;
    }
};
