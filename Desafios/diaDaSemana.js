/*
  Dado um número de 1 a 7, imprima o dia da semana correspondente.
  Entendendo que o 1 dia da semana é domingo e o ultimo dia o 7 é
  o sabado, deve criar um algoritmo quando usuario pesquisar entre
  1 ao 7 dia deverá retornar o dia da semana respectivo.
*/

const dia = [

    { 1: "Domingo" },
    { 2: "Segunda-feira" },
    { 3: "Terça-feira" },
    { 4: "Quarta-feira" },
    { 5: "Quinta-feira" },
    { 6: "Sexta-feira" },
    { 7: "Sábado" }

];
console.log(dia[7 - 1]);

/*
 dia[1] acessa o segundo objeto do array.
[2] acessa a propriedade 2 desse objeto.
O resultado será "Segunda-feira".
*/