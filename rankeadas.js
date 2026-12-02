function ranking(vitorias, derrotas) {
  let saldo = vitorias - derrotas;
  let nivel;

  if (saldo <= 10) {
    nivel = "Ferro";
  } else if (saldo <= 20) {
    nivel = "Bronze";
  } else if (saldo <= 50) {
    nivel = "Prata";
  } else if (saldo <= 80) {
    nivel = "Ouro";
  } else if (saldo <= 90) {
    nivel = "Diamante";
  } else if (saldo <= 100) {
    nivel = "Lendário";
  } else {
    nivel = "Imortal";
  }

  return { pontos: saldo, rank: nivel };
}

let resultado = ranking(30,5)
    console.log(" O Herói tem saldo de " + resultado.pontos + " vitórias, está no nível " + resultado.rank)

    