// =====================================================================
//  CONFIGURAZIONE — l'unico file che serve modificare
// =====================================================================
//  - titolo / dedica: testo della schermata iniziale
//  - AMICI: un elemento per amico.
//      foto:   percorso dell'immagine (es. 'amici/luca.jpg'); null = faccina disegnata
//      vocali: elenco di clip. file = percorso mp3; null = vocina finta (segnaposto)
// =====================================================================

window.CONFIG = {
  titolo: 'LoopBox',
  dedica: 'Buon Secret Santa! Fai un beat, metti in loop la chitarra e fai parlare gli amici.',
};

window.AMICI = [
  { nome: 'Amico 1', foto: null, vocali: [
    { titolo: 'Vocale 1', file: null },
    { titolo: 'Vocale 2', file: null },
  ]},
  { nome: 'Amico 2', foto: null, vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Amico 3', foto: null, vocali: [
    { titolo: 'Vocale 1', file: null },
    { titolo: 'Vocale 2', file: null },
  ]},
  { nome: 'Amico 4', foto: null, vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Amico 5', foto: null, vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Amico 6', foto: null, vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
];
