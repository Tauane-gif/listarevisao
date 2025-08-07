//lista 3 atv 02

const teclado = require(`prompt-sync`)();
let x: number = 0;
let y: number = 0;
let continua: boolean = true;

while (continua == true) {
    x = parseInt(teclado(`Digite o valor de x:`));
    y = parseInt(teclado(`Digite o valor y:`));

    if (Number.isNaN(x) || Number.isNaN(y)) {
        continua = false;
    } else {
        if (x > 0 && y > 0) {
            console.log(`primeiro`);
        } else if (x < 0 && y > 0) {
            console.log(`segundo`);
        }
        else if (x < 0 && y < 0) {
            console.log(`terceiro`);
        }
        else {
            console.log(`quarto`);
        }
    }
}
