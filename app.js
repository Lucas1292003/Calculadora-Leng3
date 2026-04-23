let num1 = prompt("Ingresa el primer número:");
let num2 = prompt("Ingresa el segundo número:");

let operacion = prompt("Elige la operación: suma, resta, multiplicacion o division");

num1 = parseFloat(num1);
num2 = parseFloat(num2);

let resultado;

if (operacion === "suma") {
    resultado = num1 + num2;
} else if (operacion === "resta") {
    resultado = num1 - num2;
} else if (operacion === "multiplicacion") {
    resultado = num1 * num2;
} else if (operacion === "division") {
    if (num2 !== 0) {
        resultado = num1 / num2;
    } else {
        resultado = "Error: No se puede dividir por cero";
    }
} else {
    resultado = "Operación no válida";
}

alert("El resultado de la " + operacion + " es: " + resultado);