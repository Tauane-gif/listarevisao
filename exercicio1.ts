// lista 1 atv 01

const teclado = require('prompt-sync')();
let n1: number = 0; 
let n2: number = 0; 
let soma: number = 0; 

n1 = parseFloat(teclado('Digite o primeiro valor: '));
n2 = parseFloat(teclado('Digite o segundo valor: ')); 

soma = (n1+n2)

console.log(soma); 