function isPalindrome(inputStr) {
  for (let i = 0; i < inputStr.length / 2; i++) {
    if (inputStr[i] !== inputStr[inputStr.length - 1 - i]) {
      return false;
    }
  }

  return true;
}

function verificar() {
  let palabra = document.getElementById("palabra").value.trim();
  let resultado = document.getElementById("resultado2");

  if (palabra === "") {
    resultado.textContent = "Error: el campo está vacío.";
  } else {
    resultado.textContent = "Resultado: " + isPalindrome(palabra);
  }
}
