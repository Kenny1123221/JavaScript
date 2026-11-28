/*
 Classificar pessoas maiores de idade
 Dado um array de objetos onde cada objeto tem as propriedades
 nome e idade, escreva uma função que retorne um novo array
 contendo apenas as pessoas com 18 anos ou mais.
*/

const pessoas = [
    {
        nome: "Carlos",
        idade: 15
    },
    {
        nome: "Matheus",
        idade: 20
    },
    {
        nome: "João",
        idade: 14
    },
    {
        nome: "Lucas",
        idade: 22
    },
    {
        nome: "Rogerio",
        idade: 11
    },
    {
        nome: "Paulo",
        idade: 19
    }
];

function verificarIdade(pessoa) {
    pessoas.forEach((pessoa) => {
        if (pessoa.idade >= 18) {
            console.log(`${pessoa.nome} é maior de idade.`)
        }
    }
    )
}

console.log(verificarIdade());