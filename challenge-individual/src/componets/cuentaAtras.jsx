export default function CuentaAtras({ tiempo }) {
    const tiempoMinutos = Math.floor(tiempo / 60);
    const tiempoSegundos = tiempo % 60;
    return (
        <div>
            <h1>{tiempoMinutos}:{tiempoSegundos}</h1>
        </div>
    )
}