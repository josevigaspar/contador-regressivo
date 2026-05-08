const contador = document.getElementById("contador");

// Altere a data abaixo para o seu objetivo
const tempoObjetivo = new Date("2026-12-31 23:59:59");

function calculaTempo(tempoObjetivo) {
  let tempoAtual = new Date();
  let tempoFinal = tempoObjetivo - tempoAtual;

  if (tempoFinal <= 0) {
    return "Objetivo concluído!";
  }

  let segundos = Math.floor(tempoFinal / 1000);
  let minutos = Math.floor(segundos / 60);
  let horas = Math.floor(minutos / 60);
  let dias = Math.floor(horas / 24);

  segundos %= 60;
  minutos %= 60;
  horas %= 24;

  return `${dias} dias ${horas} horas ${minutos} minutos ${segundos} segundos`;
}

function atualizaContador() {
  contador.textContent = calculaTempo(tempoObjetivo);
}

atualizaContador();
setInterval(atualizaContador, 1000);