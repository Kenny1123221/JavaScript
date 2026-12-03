/*
Crie um array com cinco nomes:
const nomes = ["Carlos", "Maria", "João", "Ana", "Pedro"];
Sua missão é percorrer o array e mostrar uma mensagem de boas-vindas para cada pessoa.
*/

function listaNomes() {
    nomes.forEach((nome) => {
        console.log(`Bem-vindo(a) ${nome}!`)
    })
}

nomes = ["Carlos", "Maria", "João", "Ana", "Pedro"];
listaNomes();