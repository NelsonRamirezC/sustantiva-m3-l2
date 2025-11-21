let nombre = "Pedro";
let edad = 15;
let estado = true;
let saldo = null;
let propiedades = undefined; // let propiedades;


console.log(typeof(nombre)); // string
console.log(typeof(edad)); // number
console.log(typeof(estado)); // boolean
console.log(typeof(saldo)); // null -> object
console.log(typeof(propiedades)); //undefined 

console.log("-".repeat(15));
let numero1 = "12,";
console.log(typeof(numero1)); // string
numero1 = Number(numero1);
console.log(typeof(numero1)); // string
console.log(numero1);

if(isNaN(numero1)){
    console.log(`El valor ingresado no corresponde a un número`)
}


console.log("Cantidad letras nombre:", nombre.length);
console.log("Primera letra del nombre", nombre.charAt(0));