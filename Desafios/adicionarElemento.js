/*
Crie uma função chamada adicionarElemento
Crie uma função chamada adicionarElemento que aceite dois
parâmetros: um array e um elemento.
- A função deverá adicionar o elemento recebido como parametro
dentro do array porem precisa verificar se esse elemento que
deseja adicionar já não exista no array, caso ele já exista dentro do
array não deverá ser adicionado ao array.
- Ao final o array não deve ter itens duplicado se tentar chamar a
função duas vezes tentando adicionar mais de uma vez o mesmo
elemento no array.
*/

const numeros = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20];
let adicionar = 22;

function adicionarElemento() {
    if (!numeros.includes(adicionar)) {
        numeros.push(adicionar)
        return `${numeros}`
    } else {
        return `O número ${adicionar} já está na lista.`
    }
}
console.log(adicionarElemento());