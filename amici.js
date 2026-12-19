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
    { titolo: 'Il solito rincoglionito', file: 'amici/schiosse-rincoglionito.mp3' },
  ]},
  { nome: 'Biggie', foto: 'amici/biggie.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Della', foto: 'amici/della.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
  { nome: 'Fabri', foto: 'amici/fabri.webp', vocali: [
    { titolo: 'Vocale 1', file: 'amici/fabri-1.mp3' },
    { titolo: 'Vocale 2', file: 'amici/fabri-2.mp3' },
    { titolo: 'Vocale 3', file: 'amici/fabri-3.mp3' },
  ]},
  { nome: 'Fracca', foto: 'amici/fracca.webp', vocali: [
    { titolo: 'Ma Areo sveglia', file: 'amici/fracca-sveglia.mp3' },
  ]},
  { nome: 'Goat', foto: 'amici/goat.webp', vocali: [
    { titolo: 'TE!', file: 'amici/goat-te.mp3' },
    { titolo: 'Sì o no?', file: 'amici/goat-si-o-no.mp3' },
  ]},
  { nome: 'Ivano', foto: 'amici/ivano.webp', vocali: [
    { titolo: 'Dai!', file: 'amici/ivano-dai.mp3' },
    { titolo: 'Verso', file: 'amici/ivano-verso.mp3' },
    { titolo: 'Areo ma quindia', file: 'amici/ivano-quindia.mp3' },
    { titolo: 'Verso 2', file: 'amici/ivano-verso-2.mp3' },
    { titolo: 'TE!', file: 'amici/ivano-te.mp3' },
    { titolo: 'Verso 3', file: 'amici/ivano-verso-3.mp3' },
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
    { titolo: 'Andare a fare nel culo', file: 'amici/ser-culo.mp3' },
    { titolo: 'Che testa di cazzo devi avere', file: 'amici/ser-testa.mp3' },
    { titolo: 'Vocale 2', file: 'amici/ser-2.mp3' },
  ]},
  { nome: 'Strippola', foto: 'amici/strippola.webp', vocali: [
    { titolo: 'Vocale 1', file: 'amici/strippola-1.mp3' },
  ]},
  { nome: 'Tasso', foto: 'amici/tasso.webp', vocali: [
    { titolo: 'No sta tanto rompar i coioni', file: 'amici/tasso-coioni.mp3' },
  ]},
  { nome: 'Vongola', foto: 'amici/vongola.webp', vocali: [
    { titolo: 'Vocale 1', file: null },
  ]},
];
