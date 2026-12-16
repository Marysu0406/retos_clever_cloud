function digitsSum(inputInt) {
  let numero = Math.abs(inputInt);
  let suma = 0;

  while (numero > 0) {
    suma += numero % 10;
    numero = Math.floor(numero / 10);
  }

  return suma;
}

function calcular() {
  let entrada = document.getElementById("numero").value.trim();
  let resultado = document.getElementById("resultado1");
  let numero = Number(entrada);

  if (entrada === "") {
    resultado.textContent = "Error: el campo está vacío.";
  } else if (!Number.isInteger(numero)) {
    resultado.textContent = "Error: ingresa un número entero.";
  } else {
    resultado.textContent = "Resultado: " + digitsSum(numero);
  }
}
