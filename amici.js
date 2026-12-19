// =====================================================================
//  CONFIGURAZIONE — l'unico file che serve modificare
// =====================================================================
//  - titolo / dedica: testo della schermata iniziale
//  - AMICI: un elemento per amico.
//      foto:   percorso dell'immagine (es. 'amici/luca.webp', meglio tonda su fondo trasparente); null = faccina disegnata
//      vocali: elenco di clip. file = percorso mp3; null = vocina finta (segnaposto)
//      festeggiato: true = il destinatario del regalo, grande al centro della schermata iniziale
// =====================================================================

window.CONFIG = {
  titolo: 'LoopBox',
  dedica: 'Buon Secret Santa! Fai un beat, metti in loop la chitarra e fai parlare gli amici.',
};

window.AMICI = [   // prima il festeggiato, poi gli altri in ordine alfabetico
  { nome: 'Schiosse', foto: 'amici/schiosse.webp', festeggiato: true, vocali: [
    { titolo: 'Mi merito tutti gli insulti', file: 'amici/schiosse-insulti.mp3' },
    { titolo: 'Sono un coglione', file: 'amici/schiosse-lo-so.mp3' },
    { titolo: '…e sono un coglione', file: 'amici/schiosse-e-sono.mp3' },
  ]},
  { nome: 'Biggie', foto: 'amici/biggie.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Della', foto: 'amici/della.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Fabri', foto: 'amici/fabri.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Fracca', foto: 'amici/fracca.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Goat', foto: 'amici/goat.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Ivano', foto: 'amici/ivano.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Marciotto', foto: 'amici/marciotto.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Mbare', foto: 'amici/mbare.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Renato', foto: 'amici/renato.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Seba', foto: 'amici/seba.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Ser', foto: 'amici/ser.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Strippola', foto: 'amici/strippola.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Tasso', foto: 'amici/tasso.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Vongola', foto: 'amici/vongola.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
];
