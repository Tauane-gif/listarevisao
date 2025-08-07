//lista 4 atv 01

const teclado = require(`prompt-sync`)();

 let x = parseInt(teclado(`Digite um número entre 1 e 1000: `));

for(let i = 1; i <= x; i++){
    if(i % 2 ! == 0){
     console.log(i); 
    }
}



