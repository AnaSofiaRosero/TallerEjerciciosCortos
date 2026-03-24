// 4. Operadores, Condicionales, Ciclos y Excepciones
// Ejercicio 4.1:

console.log(10 === "10"); // false
console.log(10 == "10");  // true


//Ejercicio 4.2:

let numero = 7;

if (numero % 2 === 0) {
  console.log("Par");
} else {
  console.log("Impar");
}


// Ejercicio 4.3

for (let i = 1; i <= 5; i++) {
  console.log(i);
}


//Ejercicio 4.4

try {
  throw new Error("Este es un error.");
} catch (error) {
  console.log("Ocurrió un error:", error.message);
}
