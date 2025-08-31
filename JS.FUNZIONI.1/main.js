// VARIABILI IMPORTANTI

let numerolanci = prompt('Inserisci il numero dei lanci;');

let giocatagiocatore1 = (Math.floor(Math.random() * (6 - 1) + 1)) * numerolanci;
let giocatagiocatore2 = (Math.floor(Math.random() * (6 - 1) + 1)) * numerolanci;

console.log(giocatagiocatore1, giocatagiocatore2);

// FUNZIONE

function giocoadadi(numerolanci){
if(giocatagiocatore1 > giocatagiocatore2){
  console.log(`Giocatore 1 vince e totalizza ${giocatagiocatore1}`);
}else if(giocatagiocatore1 < giocatagiocatore2){
  console.log(`Giocatore 2 vince e totalizza ${giocatagiocatore2}`);
}else{
  console.log('Pareggio');
}

}

let tiro = numerolanci;
giocoadadi(tiro);











