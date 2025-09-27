

const oferta = ['JavaScript', 'React', 'Node', 'CSS', 'Git'];
const candidatos = [
  { id: 'juan', skills: ['JavaScript', 'React', 'Node', 'Git'] },
  { id: 'ana', skills: ['JavaScript', 'CSS', 'React', 'Node', 'Git'] },
  { id: 'leo', skills: ['HTML', 'CSS'] },
];

let minHabilidades = Math.floor(oferta.length * 0.7);

let candidatosFiltrados = candidatos.filter(candidato => {
  let coincidencias = 0;
  let ofertaMinusculas = oferta.map(skill => skill.toLowerCase());
  let candidatoMinusculas = candidato.skills.map(skill => skill.toLowerCase());
  
  for(const skill of candidatoMinusculas) {
      if(ofertaMinusculas.includes(skill)){
          coincidencias++;
      }
  }
  return coincidencias >= minHabilidades;
});

let idsCandidatos = candidatosFiltrados.map(candidato => candidato.id);
let idsOrdenados = idsCandidatos.sort();

console.log("Habilidades mínimas requeridas:", minHabilidades);
console.log("Candidatos que cumplen:", candidatosFiltrados);
console.log("Resultado final (IDs ordenados):", idsOrdenados);