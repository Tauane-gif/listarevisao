//lista 2 atv 04

const teclado = require(`prompt-sync`)();
let horai: number = 0; 
let horaf: number = 0; 
let duracao: number = 0; 

horai = parseInt(teclado(`Digite hora inicial: `))
horaf = parseInt(teclado(`Digite hora final: `))

if(horai < horaf){
    duracao = horaf - horai 
}
else{
    duracao = 24 - horai + horaf;
}
console.log(`A duração do jogo foi de ${duracao}`); 