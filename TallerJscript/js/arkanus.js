
function decodeSpell(spell) {

  const symbolValues = { '☽': 1, '☾': 5, '♁': 10, '⚕': 50, '⚡': 100 };
  
  let totalValue = 0;

  for (let i = 0; i < spell.length; i++) {
    const currentSymbol = spell[i];
    const currentValue = symbolValues[currentSymbol];
    

    if (currentValue === undefined) {
      console.log(`Error en '${spell}': El símbolo '${currentSymbol}' es desconocido.`);
      return NaN;
    }
    

    const nextSymbol = spell[i + 1];
    const nextValue = symbolValues[nextSymbol];


    if (nextValue > currentValue) {
      totalValue = totalValue - currentValue;
    } else {
 
      totalValue = totalValue + currentValue;
    }
  }
  
  console.log(`El valor del códice '${spell}' es: ${totalValue}`);
  return totalValue;
}

decodeSpell('☽☾');   
decodeSpell('☾☽☽☽'); 
decodeSpell('☽⚕');    
decodeSpell('⚕.♒');   