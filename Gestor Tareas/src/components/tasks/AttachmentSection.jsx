import { useState } from "react";
import Swal from "sweetalert2";
import { FaPaperclip, FaFilePdf, FaCloudUploadAlt } from "react-icons/fa";

// Muestra los archivos adjuntos de la tarea y permite subir uno nuevo
export const AttachmentSection = ({ attachments = [], onUpload }) => {

    const [archivo, setArchivo] = useState(null);

    const subirArchivo = () => {

        if (!archivo) {
            Swal.fire({
                icon: "warning",
                title: "Primero elige un archivo"
            });
            return;
        }

        onUpload(archivo);
        setArchivo(null);
    };

    return (

        <div>

            <h4><FaPaperclip /> Archivos adjuntos</h4>

            <div className="lista-adjuntos">

                {attachments.length === 0 && (
                    <p>Todavía no has subido archivos</p>
                )}

                {attachments.map((item) => (
                    <div className="item-adjunto" key={item.id}>

                        {item.type === "image" ? (
                            <img src={item.url} alt={item.name} width="120" />
                        ) : (
                            <a href={item.url} target="_blank" rel="noreferrer">
                                <FaFilePdf /> {item.name}
                            </a>
                        )}

                    </div>
                ))}

            </div>

            <input
                className="input-archivo"
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => setArchivo(e.target.files[0])}
            />

            <button className="boton-principal" onClick={subirArchivo}>
                <FaCloudUploadAlt /> Subir archivo
            </button>

        </div>
    );
};
