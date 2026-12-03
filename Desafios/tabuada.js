/*
Crie uma função chamada tabuada() que receba um número e mostre a tabuada dele de 1 até 10.
*/

function tabuada(numero) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }
}

tabuada(10);