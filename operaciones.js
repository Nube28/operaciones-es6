
function suma(a, b) {
  return a + b;
}


function resta(a, b) {
  return a - b;
}


function multiplicacion(a, b) {
  return a * b;
}


function division(a, b) {
  if (b === 0) {
    throw new Error("No se puede calcular el cero");
  }
  return a / b;
}


function modulo(a, b) {
  if (b === 0) {
    throw new Error("No se puede calcular el cero");
  }
  return a % b;
}


const PI = Math.PI;


module.exports = {
  suma,
  resta,
  multiplicacion,
  division,
  modulo,
  PI
};

