// lista 1 atv 03 
const teclado = require('prompt-sync')();
let a: number = 0;
let b: number = 0;
let c: number = 0;
let d: number = 0;

a = parseInt(teclado(`Digite o valor de A: `));
b = parseInt(teclado(`Digite o valor de B: `));
c = parseInt(teclado(`Digite o valor de C: `));
d  = parseInt(teclado(`Digite o valor de D: `));


let diferenca: number = (a * b) - (c * d);

console.log("DIFERENCA = " + diferenca ); 