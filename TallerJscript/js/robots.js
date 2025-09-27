
const lastSafeDownload = 1670000000;
const droneLogs = [
  [42, 1670000500],
  [13, 1670000000],
  [8, 1670000700],
  [8, 1670000001],
  [99, 1669999999],
];


let logsDespuesDescarga = droneLogs.filter(log => {
  const timestamp = log[1];
  return timestamp > lastSafeDownload;
});


let idsDeArchivos = logsDespuesDescarga.map(log => {
  const id = log[0];
  return id;
});


let idsUnicos = [...new Set(idsDeArchivos)];


let idsOrdenados = idsUnicos.sort((a, b) => a - b);

console.log("Registros después de la descarga:", logsDespuesDescarga);
console.log("IDs sin repetir:", idsUnicos);
console.log("Resultado final (IDs ordenados):", idsOrdenados);