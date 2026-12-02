# 🎮 Calculadora de Partidas Rankeadas

Projeto em JavaScript que calcula o saldo de partidas rankeadas de um jogador (vitórias - derrotas) e informa o nível em que ele se encontra.

Desenvolvido como exercício de estudo do bootcamp da **DIO**.

## 📋 Sobre o projeto

A função `ranking` recebe a quantidade de vitórias e derrotas de um jogador, calcula o saldo e retorna um objeto com o saldo e o nível correspondente. Ao final, uma mensagem é exibida no console.

## 🏆 Tabela de níveis

| Saldo de vitórias | Nível |
|---|---|
| 10 ou menos (inclui saldo negativo) | Ferro |
| 11 a 20 | Bronze |
| 21 a 50 | Prata |
| 51 a 80 | Ouro |
| 81 a 90 | Diamante |
| 91 a 100 | Lendário |
| 101 ou mais | Imortal |

> O enunciado original deixava o valor 10 fora das faixas ("menor que 10" e "entre 11 e 20"). Neste projeto, o 10 foi considerado como **Ferro**.

## 🧰 Conceitos utilizados

- Variáveis
- Operadores
- Estruturas de decisão (`if / else if / else`)
- Laços de repetição (`for`)
- Funções
- Objetos e arrays

## 💻 Código

```javascript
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

    return { saldo: saldo, nivel: nivel };
}

```

## ▶️ Como executar

**Pré-requisito:** [Node.js](https://nodejs.org/) instalado.

1. Clone o repositório:
   ```bash
   git clone https://github.com/Lucca-dev-port/calculadora-ranqueada-dio.git
   ```
2. Entre na pasta do projeto:
   ```bash
   cd calculadora-ranqueada-dio
   ```
3. Execute o arquivo:
   ```bash
   node rankeadas.js
   ```

Também é possível colar o código no **Console** do navegador (tecla F12).

## 📤 Saída esperada

```
O Herói tem de saldo de 2 está no nível de Ferro
O Herói tem de saldo de 25 está no nível de Prata
O Herói tem de saldo de 90 está no nível de Diamante
O Herói tem de saldo de 150 está no nível de Imortal
```

## 🧪 Casos de teste nos limites

| Vitórias | Derrotas | Saldo | Nível esperado |
|---|---|---|---|
| 5 | 10 | -5 | Ferro |
| 10 | 0 | 10 | Ferro |
| 11 | 0 | 11 | Bronze |
| 20 | 0 | 20 | Bronze |
| 21 | 0 | 21 | Prata |
| 100 | 0 | 100 | Lendário |
| 101 | 0 | 101 | Imortal |

## 👤 Autor

Feito por **Lucca** como parte dos estudos em JavaScript.

[![GitHub](https://img.shields.io/badge/GitHub-Lucca--dev--port-181717?logo=github)](https://github.com/Lucca-dev-port)
