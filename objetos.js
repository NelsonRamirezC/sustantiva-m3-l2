let estudiantePedro = {
    nombre: "Pedro",
    apellido: "Soto",
    edad: 35,
    becado: true,
    alimentacion: false,
    cargas: null,
    direccion: {
        calle: "Calle 1",
        numeracion: "14a",
        comuna: "Macul",
        region: "Metropolitana"
    },
    notas: [7, 4, 5, 6]
};

estudiantePedro.nombre = "Carlos";
estudiantePedro["apellido"] = "Godoy";

console.log(estudiantePedro.nombre);
console.log(estudiantePedro["apellido"]);

console.log("Comuna del estudiante:", estudiantePedro.direccion.comuna);

console.log("Notas del estudiante:", estudiantePedro.notas);

