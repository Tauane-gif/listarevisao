//lista 4 atv 05
const teclado = require(`prompt-sync`)();
let n: number = 1; 
let fatorial: number = 1;

n = parseInt(teclado(`Digite um número: `)); 

for( let i = 1; i <= n; i++){
 fatorial = fatorial * i;
}
console.log(fatorial);