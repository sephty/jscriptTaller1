

function esAnagrama(palabra1, palabra2) {
  console.log(`\nComparando '${palabra1}' y '${palabra2}':`);
  
  let p1_minusculas = palabra1.toLowerCase();
  let p2_minusculas = palabra2.toLowerCase();
  
  let p1_letras = p1_minusculas.split('');
  let p2_letras = p2_minusculas.split('');

  let p1_ordenado = p1_letras.sort();
  let p2_ordenado = p2_letras.sort();
  
  let p1_final = p1_ordenado.join('');
  let p2_final = p2_ordenado.join('');

  console.log(`Forma ordenada de '${palabra1}': ${p1_final}`);
  console.log(`Forma ordenada de '${palabra2}': ${p2_final}`);

  let resultado = (p1_final === p2_final);
  console.log("¿Son anagramas?:", resultado);
  return resultado;
}

esAnagrama('cinema', 'iceman');
esAnagrama('Listen', 'Silent');
esAnagrama('hello', 'world');