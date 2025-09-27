

function encontrarPrimerUnico(portales) {
  let listaDePortales = portales.split('');

  let primerIndiceUnico = listaDePortales.findIndex((portal, index, array) => {
    let primeraAparicion = array.indexOf(portal);
    let ultimaAparicion = array.lastIndexOf(portal);
    return primeraAparicion === ultimaAparicion;
  });

  console.log(`\nBuscando en '${portales}':`);
  console.log("Índice del primer portal fuera de fase:", primerIndiceUnico);
  return primerIndiceUnico;
}

encontrarPrimerUnico('quasar');
encontrarPrimerUnico('aabbccddeeffg');
encontrarPrimerUnico('xyxyxy');