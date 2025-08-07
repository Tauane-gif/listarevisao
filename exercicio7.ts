//lista 3 atv 01

const teclado = require(`prompt-sync`)();
let senha: number = 0; 

senha = parseInt(teclado(`Digite uma senha: `));

while(senha != 2002){
    console.log(`SENHA INVÁLIDA`)
    senha = parseInt(teclado(`Digite uma senha:`));
}
console.log(`ACESSO PERMITIDO`)