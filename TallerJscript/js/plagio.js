
const base = [
  'El conocimiento es poder.',
  'Aprender nunca es una pérdida de tiempo!',
  'Programar es divertido',
];
const frasesEstudiante = [
  'el conocimiento es poder',
  ' Aprender nunca es una pérdida de tiempo ',
  'programar es divertido.',
  'La práctica hace al maestro',
];

function limpiar(frase) {
    return frase.toLowerCase().replace(/[.!?]/g, '').trim();
}

let baseLimpia = base.map(frase => limpiar(frase));
let baseSet = new Set(baseLimpia);


let frasesPlagiadas = frasesEstudiante.filter(fraseOriginal => {
    let fraseLimpiaEstudiante = limpiar(fraseOriginal);
   
    return baseSet.has(fraseLimpiaEstudiante);
});

console.log("Base de datos de frases (limpias):", baseSet);
console.log("Frases del estudiante que son plagio (originales):", frasesPlagiadas);