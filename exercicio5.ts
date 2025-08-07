// lista 2 atv 02

const teclado = require(`prompt-sync`)();
let n: number = 0; 

n = parseInt(teclado(`Digite um número: `))

if( n % 2 == 0){
    console.log(`O número ${n} é par`)
}
else{
    console.log(`o número ${n} é ímpar`)
}