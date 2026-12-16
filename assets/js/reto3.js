function integerSort(inputArray) {
  let arreglo = inputArray.slice();

  for (let i = 0; i < arreglo.length - 1; i++) {
    for (let j = 0; j < arreglo.length - 1 - i; j++) {
      if (arreglo[j] > arreglo[j + 1]) {
        let aux = arreglo[j];
        arreglo[j] = arreglo[j + 1];
        arreglo[j + 1] = aux;
      }
    }
  }

  return arreglo;
}

function ordenar() {
  let entrada = document.getElementById("numeros").value.trim();
  let resultado = document.getElementById("resultado3");

  if (entrada === "") {
    resultado.textContent = "Error: el campo está vacío.";
    return;
  }

  let datos = entrada.split(",");
  let numeros = [];

  for (let i = 0; i < datos.length; i++) {
    let numero = Number(datos[i]);

    if (datos[i].trim() === "" || !Number.isInteger(numero)) {
      resultado.textContent = "Error: ingresa números enteros.";
      return;
    }

    numeros.push(numero);
  }

  resultado.textContent = "Resultado: [" + integerSort(numeros).join(", ") + "]";
}
