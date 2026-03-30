// 1
function tabuada(num) {
  for (let i = 1; i <= 10; i++) {
    console.log(`${num} X ${i} = ${num * i}`);
  }
}

// 2
function maiorMenor(numeros) {
  let maior = numeros[0];
  let menor = numeros[0];

  for (let numero of numeros) {
    if (numero > maior) {
      maior = numero;
    }
    if (numero < menor) {
      menor = numero;
    }
  }

  console.log(`Maior: ${maior}
Menor: ${menor}`);
}

// 3
function pares(numerosP) {
  for (let pares of numerosP) {
    if (pares % 2 == 0) {
      console.log(pares);
    }
  }
}

// export
export { tabuada, maiorMenor, pares };
