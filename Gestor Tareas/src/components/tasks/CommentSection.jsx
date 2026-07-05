import { useState } from "react";
import Swal from "sweetalert2";
import { FaRegCommentDots, FaPaperPlane } from "react-icons/fa";

// Muestra los comentarios de una tarea y deja agregar uno nuevo
export const CommentSection = ({ comments = [], onAddComment }) => {

    const [texto, setTexto] = useState("");

    const agregarComentario = () => {

        if (!texto.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Escribe algo antes de enviar"
            });
            return;
        }

        onAddComment(texto);
        setTexto("");
    };

    return (

        <div>

            <h4><FaRegCommentDots /> Comentarios</h4>

            <div className="lista-comentarios">

                {comments.length > 0 ? (

                    comments.map(comentario => (
                        <div className="item-comentario" key={comentario.id}>
                            <p>{comentario.text}</p>
                            <small>{new Date(comentario.createdAt).toLocaleString()}</small>
                        </div>
                    ))

                ) : (
                    <p>Todavía no hay comentarios</p>
                )}

            </div>

            <input
                className="input-tarea"
                type="text"
                placeholder="Escribe un comentario..."
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
            />

            <button className="boton-principal" onClick={agregarComentario}>
                <FaPaperPlane /> Enviar
            </button>

        </div>
    );
};
