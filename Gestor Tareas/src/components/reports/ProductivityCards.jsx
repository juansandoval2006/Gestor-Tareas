import { FaListUl, FaCheckCircle, FaHourglassHalf, FaChartLine } from "react-icons/fa";

// Tarjetas chiquitas con los numeros generales de las tareas
export const ProductivityCards = ({ tasks }) => {

    const total = tasks.length;

    const completadas = tasks.filter(tarea => tarea.status === "completed").length;

    const pendientes = tasks.filter(tarea => tarea.status === "pending").length;

    const porcentaje = total === 0 ? 0 : Math.round((completadas / total) * 100);

    return (

        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
                gap: "14px"
            }}
        >

            <div className="tarjeta-panel" style={{ padding: "18px" }}>
                <h3><FaListUl /> Total</h3>
                <h2>{total}</h2>
            </div>

            <div className="tarjeta-panel" style={{ padding: "18px" }}>
                <h3><FaCheckCircle /> Completadas</h3>
                <h2>{completadas}</h2>
            </div>

            <div className="tarjeta-panel" style={{ padding: "18px" }}>
                <h3><FaHourglassHalf /> Pendientes</h3>
                <h2>{pendientes}</h2>
            </div>

            <div className="tarjeta-panel" style={{ padding: "18px" }}>
                <h3><FaChartLine /> Productividad</h3>
                <h2>{porcentaje}%</h2>
            </div>

        </div>
    );
};
