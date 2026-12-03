/*
Crie uma função chamada verificarIdade() que receba a idade de uma pessoa.
- Se tiver 18 anos ou mais, mostre "Maior de idade".
- Se tiver menos de 18 anos, mostre "Menor de idade".
*/

function verificarIdade(idade) {
    if (idade >= 18) {
        console.log("Maior de idade.");
    } else {
        console.log("Menor de idade.");
    }
}

verificarIdade(20);