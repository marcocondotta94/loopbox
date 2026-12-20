// =====================================================================
//  CONFIGURAZIONE — l'unico file che serve modificare
// =====================================================================
//  - titolo / dedica: testo della schermata iniziale
//  - gioco: le due parole fuse nel titolo; le lettere in comune sono colorate a metà
//  - AMICI: un elemento per amico.
//      foto:   percorso dell'immagine (es. 'amici/luca.webp', meglio tonda su fondo trasparente); null = faccina disegnata
//      bocca:  la stessa immagine con la bocca aperta (fatta con strumenti/bocca.py): si alterna con foto mentre parla
//      vocali: elenco di clip. file = percorso mp3; null = vocina finta (segnaposto)
//      festeggiato: true = il destinatario del regalo, grande al centro della schermata iniziale
// =====================================================================

window.CONFIG = {
  titolo: 'Choloopstation',
  gioco: ['Cholo', 'Loop Station'],   // Cholo è il soprannome del festeggiato
  dedica: 'Buon Secret Santa! Fai un beat, suona la drum machine e fai parlare gli amici.',
};

window.AMICI = [   // prima il festeggiato, poi gli altri in ordine alfabetico
  { nome: 'Schiosse', foto: 'amici/schiosse.webp', bocca: 'amici/schiosse-bocca.webp', festeggiato: true, vocali: [
    { titolo: 'Sono un coglione', file: 'amici/schiosse-lo-so.mp3' },
    { titolo: 'Mi merito tutti gli insulti', file: 'amici/schiosse-insulti.mp3' },
    { titolo: '…e sono un coglione', file: 'amici/schiosse-e-sono.mp3' },
    { titolo: 'Il solito rincoglionito', file: 'amici/schiosse-rincoglionito.mp3' },
  ]},
  { nome: 'Biggie', foto: 'amici/biggie.webp', bocca: 'amici/biggie-bocca.webp', vocali: [
    { titolo: 'Oh Giorgio', file: 'amici/biggie-giorgio.mp3' },
    { titolo: 'Smettila di fare il cretino in montagna', file: 'amici/biggie-cretino.mp3' },
    { titolo: 'Datti una reffata va là', file: 'amici/biggie-reffata.mp3' },
  ]},
  { nome: 'Della', foto: 'amici/della.webp', bocca: 'amici/della-bocca.webp', vocali: [
    { titolo: 'Mi hai rotto i coglioni', file: 'amici/della-coglioni.mp3' },
    { titolo: 'Capisci?', file: 'amici/della-capisci.mp3' },
  ]},
  { nome: 'Fabri', foto: 'amici/fabri.webp', bocca: 'amici/fabri-bocca.webp', vocali: [
    { titolo: 'Ma quanto ebete bisogna essere', file: 'amici/fabri-ebete.mp3' },
    { titolo: 'Vocale 1', file: 'amici/fabri-1.mp3' },
    { titolo: 'Non so neanche come descriverti', file: 'amici/fabri-descriverti.mp3' },
    { titolo: 'Vocale 2', file: 'amici/fabri-2.mp3' },
  ]},
  { nome: 'Fracca', foto: 'amici/fracca.webp', bocca: 'amici/fracca-bocca.webp', vocali: [
    { titolo: 'Ma Areo sveglia', file: 'amici/fracca-sveglia.mp3' },
  ]},
  { nome: 'Goat', foto: 'amici/goat.webp', bocca: 'amici/goat-bocca.webp', vocali: [
    { titolo: 'TE!', file: 'amici/goat-te.mp3' },
    { titolo: 'Sì o no?', file: 'amici/goat-si-o-no.mp3' },
  ]},
  { nome: 'Ivano', foto: 'amici/ivano.webp', bocca: 'amici/ivano-bocca.webp', vocali: [
    { titolo: 'Dai!', file: 'amici/ivano-dai.mp3' },
    { titolo: 'Verso', file: 'amici/ivano-verso.mp3' },
    { titolo: 'Areo ma quindia', file: 'amici/ivano-quindia.mp3' },
    { titolo: 'Verso 2', file: 'amici/ivano-verso-2.mp3' },
    { titolo: 'TE!', file: 'amici/ivano-te.mp3' },
    { titolo: 'Verso 3', file: 'amici/ivano-verso-3.mp3' },
  ]},
  { nome: 'Marciotto', foto: 'amici/marciotto.webp', bocca: 'amici/marciotto-bocca.webp', vocali: [
    { titolo: 'Areo ma…', file: 'amici/marciotto-1.mp3' },
    { titolo: 'Schiosse!', file: 'amici/marciotto-schiosse.mp3' },
  ]},
  { nome: 'Mbare', foto: 'amici/mbare.webp', bocca: 'amici/mbare-bocca.webp', vocali: [
    { titolo: 'Vocale 1 (era Fabri 2)', file: 'amici/mbare-1.mp3' },
  ]},
  { nome: 'Renato', foto: 'amici/renato.webp', bocca: 'amici/renato-bocca.webp', vocali: [
    { titolo: 'Vocale 1', file: 'amici/renato-1.mp3' },
  ]},
  { nome: 'Seba', foto: 'amici/seba.webp', bocca: 'amici/seba-bocca.webp', vocali: [
    { titolo: 'Areo reffati', file: 'amici/seba-reffati.mp3' },
    { titolo: 'Sei proprio un rincoglionito', file: 'amici/seba-rincoglionito.mp3' },
    { titolo: 'Dici solo cagate', file: 'amici/seba-cagate.mp3' },
  ]},
  { nome: 'Ser', foto: 'amici/ser.webp', bocca: 'amici/ser-bocca.webp', vocali: [
    { titolo: 'Andare a fare nel culo', file: 'amici/ser-culo.mp3' },
    { titolo: 'Che testa di cazzo devi avere', file: 'amici/ser-testa.mp3' },
    { titolo: 'Vocale 2', file: 'amici/ser-2.mp3' },
  ]},
  { nome: 'Strippola', foto: 'amici/strippola.webp', bocca: 'amici/strippola-bocca.webp', vocali: [
    { titolo: 'Vocale 1', file: 'amici/strippola-1.mp3' },
  ]},
  { nome: 'Tasso', foto: 'amici/tasso.webp', bocca: 'amici/tasso-bocca.webp', vocali: [
    { titolo: 'No sta tanto rompar i coioni', file: 'amici/tasso-coioni.mp3' },
    { titolo: 'Tu parli così solo perché…', file: 'amici/tasso-parla.mp3' },
  ]},
  { nome: 'Vongola', foto: 'amici/vongola.webp', bocca: 'amici/vongola-bocca.webp', vocali: [
    { titolo: 'Ma sei mongolo?', file: 'amici/vongola-mongolo.mp3' },
    { titolo: 'Vai svegliati', file: 'amici/vongola-svegliati.mp3' },
  ]},
];
