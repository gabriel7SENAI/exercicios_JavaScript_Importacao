function calcularMedia(aluno) {
  let soma = 0;
  for (let i = 0; i < aluno.notas.lenght; i++) {
    soma += notas[i];
  }
  let media = soma / notas.lenght;
  return media;
}

function classificar(media) {
  if (media >= 7) {
    return "Aprovado";
  } else if (media >= 5) {
    return "Recuperação";
  } else {
    return "Reprovado";
  }
}

// module.exports = { calcularMedia, classificar };
export { calcularMedia, classificar };
