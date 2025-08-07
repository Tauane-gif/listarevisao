//lista 1 atv 02 

const teclado = require('prompt-sync')();
const pi: number = 3.14159
let area: number = 0;
let raio: number = 0; 

raio = parseFloat(teclado('Digite o valor do raio do círculo: ')); 

area = pi * (raio * raio)

console.log(`A area do circulo é: ${area}`); 
