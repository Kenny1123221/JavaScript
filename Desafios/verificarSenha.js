/*
Crie uma função chamada verificarSenha() que receba uma senha.

A senha correta será "123456".
- Se a senha estiver correta, mostre "Acesso permitido!".
- Caso contrário, mostre "Senha incorreta!".
*/

function verificarSenha(senha) {
    if (senha === "123456") {
        console.log("Acesso permitido!");
    } else {
        console.log("Senha incorreta!");
    }
}

verificarSenha("12345");