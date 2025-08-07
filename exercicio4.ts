//lista 2 atv 01

const teclado = require(`prompt-sync`)();
let numero: number = parseInt(teclado(`Digite um número: `))

if(numero < 0){
    console.log(`NEGATIVO`)
}
else{
    console.log(`NÃO NEGATIVO`)
}; 