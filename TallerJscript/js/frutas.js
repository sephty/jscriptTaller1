let frutaEntrada = ['manzana', 'banana', 'kiwi', 'uva', 'banana', 'kiwi'];
let frutaSinDuplicados = [...new Set(frutaEntrada)];
let frutaInvertida = [...frutaSinDuplicados].reverse();

let responses = (frutaSinDuplicados.length === frutaInvertida.length);

if (responses) {
    console.log(true);
} else {
    console.log(false);
}

console.log('frutas:', frutaSinDuplicados);
console.log('fruta Empacada Correctamente:', frutaInvertida);


