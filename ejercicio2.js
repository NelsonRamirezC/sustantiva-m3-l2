let contadorJugador1 = 0;
let contadorJugador2 = 0;
let jugadaJugador1;
let jugadaJugador2;

function generarJugada() {
    const minCeiled = Math.ceil(0);
    const maxFloored = Math.floor(3);
    return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

// 0 = piedra
// 1 = papel
// 2 = tijeras

jugadaJugador1 = generarJugada();

jugadaJugador2 = generarJugada();

console.log("Jugada jugador 1:", jugadaJugador1);
console.log("Jugada jugador 2:", jugadaJugador2);

if (
    (jugadaJugador1 == 0 && jugadaJugador2 == 0) ||
    (jugadaJugador1 == 1 && jugadaJugador2 == 1) ||
    (jugadaJugador1 == 2 && jugadaJugador2 == 2)
) {
    console.log("Empate");
}

console.log("Resultados finales:");
console.log("Jugador 1:", contadorJugador1);
console.log("Jugador 2:", contadorJugador2);
