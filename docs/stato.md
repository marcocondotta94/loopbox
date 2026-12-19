# Stato

Aggiornato al **2026-12-19**.

## Cos'è

LoopBox è il regalo di Secret Santa per **Schiosse**: una groovebox per smartphone (beat a 16 passi, melodie, pad, loop della chitarra) con la sezione **Amici**, dove le caricature degli amici fanno sentire i loro vocali. È online su https://marcocondotta94.github.io/loopbox/ (GitHub Pages pubblica da `main` circa un minuto dopo il push).

## Fatto

- Le 15 caricature, fatte con Gemini, sono in `amici/<nome>.webp`: ritagliate tonde su fondo trasparente, 400 px. In `amici.js` c'è per primo Schiosse, il festeggiato (richiesta di Marco), poi gli altri in ordine alfabetico: Biggie, Della, Fabri, Fracca, Goat, Ivano, Marciotto, Mbare, Renato, Seba, Ser, Strippola, Tasso, Vongola. Commit `91aeac7` e `b865125`, già online.
- La schermata iniziale mostra tutti gli amici in cerchio, con Schiosse (`festeggiato: true` in `amici.js`) grande al centro. Commit `91aeac7`.
- **Vocali veri** (tagliati dai vocali WhatsApp di Marco del 19 dicembre, in `Download/`). Il numero è quello del pulsante; il primo è anche quello che parte toccando la faccia. I titoli in `amici.js` non si vedono più nell'app (vedi sotto), servono solo da promemoria.

  | Amico | Vocali, in ordine |
  |---|---|
  | Schiosse | 1 "mi merito tutti gli insulti del mondo" · 2 "io lo so che sono un coglione" · 3 "e sono un coglione" · 4 "sono il solito rincoglionito" |
  | Fabri | 1, 2, 3: suoni senza parole (whisper non trova niente), tagliato solo il silenzio iniziale |
  | Fracca | 1 "Ma Areo, sveglia!" |
  | Goat | 1 "TE!" (urlo) · 2 "Sì o no?" |
  | Ivano | 1 "Dai!" (urlo) · 2 verso tipo "ciao" · 3 "Areo ma quindia" · 4 verso · 5 "TE!" (urlo) · 6 verso. Marco ha chiesto i tre versi alternati, mai consecutivi |
  | Ser | 1 "…dovresti semplicemente andare a fare nel culo, basta" · 2 "ma che testa di cazzo devi avere" · 3 suono senza parole |
  | Strippola | 1 "Diocan!", vocale intero |
  | Tasso | 1 "no sta tanto rompar i coioni" (dialetto: whisper non lo capisce, taglio scelto sulle pause) |

  Gli altri (Biggie, Della, Marciotto, Mbare, Renato, Seba, Vongola) hanno ancora un solo "Vocale 1" con la vocina finta (`file: null`).
- **Nella scheda Amici i pulsanti dei vocali mostrano solo il numero** (1, 2, 3…), non il titolo; anche il fumetto mentre parla mostra il numero (nascosto se l'amico ha un solo vocale). Nel menu dei vocali del Beat c'è "Nome 1", "Nome 2"… (`vocName` in `app.js`). Richiesta di Marco.
- **Un vocale alla volta**: un vocale fatto partire a mano (faccia, numero, casuale, anteprima nel Beat) ferma quello che stava suonando (`solo` e `quiet` in `app.js`). Le tracce Voce 1 e Voce 2 del beat invece si possono ancora sovrapporre: se Marco vuole, si estende anche a loro.
- **Volume dei vocali** (Marco: sopra la base non si sentivano). `tidy` in `app.js` porta il volume medio della voce a circa -12 dB (non più il picco), con un limitatore sui picchi e al massimo +12 dB: prima i vocali andavano da -10 a -21 dB, ora quasi tutti -12/-13 (i suoni di Fabri -15/-16, per il tetto). In più, quando un amico parla a mano, batteria, synth e loop scendono di circa 7 dB e poi risalgono (`duck`); le tracce Voce del beat no, per non far pompare il ritmo.
- **Melodia**: i nomi delle note a sinistra della griglia sono tasti che fanno sentire la nota senza scriverla. Marco aveva chiesto una tastiera stile FL Studio, poi ha preferito tenere le 8 righe della scala per semplicità.
- L'app ricontrolla col server ogni vocale quando lo carica (`fetch(v.file, { cache: 'no-cache' })` in `app.js`), così un vocale cambiato non resta quello vecchio nella cache del browser.

Online: vocali di Schiosse e correzione della cache (commit `83bca96`), documenti e strumenti (`13d4753`), vocali degli amici, numeri e un vocale alla volta (`41f11d7`), volume e tasti delle note con il commit successivo.

## Prossimo passo

1. **I vocali degli amici che non li hanno ancora** (elenco sopra). Marco li scarica da WhatsApp nei Download e dice di chi sono e cosa tenere. Procedura qui sotto.
2. Nei Download restano vocali lunghi non usati (19 dicembre, 20.06–20.31 e 22.04, 22.13): Marco ne ha già preso dei pezzi, gli altri non li ha assegnati.

## Come si preparano i vocali

1. `python strumenti/vocali.py trascrivi "<vocale.ogg>"` stampa il testo, l'inizio e la fine di ogni parola e gli intervalli di silenzio.
2. Si sceglie il taglio: l'inizio e la fine vanno dentro un silenzio, o almeno nel punto più basso fra due parole. I tempi di whisper sono approssimativi di qualche centesimo.
3. `python strumenti/vocali.py taglia "<vocale.ogg>" <inizio> <fine> amici/<nome>-<breve>.mp3` taglia il pezzo e lo ritrascrive. Se la ritrascrizione mostra parole in più (es. una "e" all'inizio), si sposta il taglio e si ripete.
4. Si aggiunge il pezzo in `amici.js`: `{ titolo: '<promemoria>', file: 'amici/<nome>-<breve>.mp3' }`. L'ordine nell'elenco è il numero del pulsante.

Cose da sapere:
- Claude non può ascoltare l'audio: tutto passa dalla trascrizione. Su un pezzo corto whisper può capire male parole che nel vocale intero capiva bene (ha sentito "mi marito" invece di "mi merito"), quindi il controllo finale lo fa Marco ascoltando.
- L'app toglie da sola il silenzio ai bordi e normalizza il volume (`tidy` in `app.js`), ma Marco preferisce che il file parta già da dove inizia il suono: quando chiede di togliere il silenzio iniziale, si parte un paio di centesimi prima del suono e si lascia la fine.
- Spesso prima della voce c'è un rumore basso (respiro, telefono): Marco vuole che il pezzo parta dalla parola, non dal rumore. Per distinguerli serve guardare volume e centroide spettrale ogni 10–20 ms (numpy su `vocali.leggi`): la voce o la "s" hanno un salto netto di volume o di frequenza.
- Sui versi e sugli urli senza parole whisper inventa frasi ("Sottotitoli a cura di…", "Ciao!", "TURN!"): i tagli si fanno guardando il volume.
- Si usa mp3, perché i `.opus` di WhatsApp non vanno su tutti gli iPhone.
- I pezzi corti (1-4 s) funzionano meglio nel beat (tracce Voce 1 e Voce 2).

## Idee aperte

- **Più suoni di batteria, divisi per genere** (house, techno, hip hop, trap): Marco l'ha chiesto, la discussione è ferma alla prima domanda. Oggi ogni traccia ha un solo suono, sintetizzato dal codice (`DRUM` in `app.js`), e i preset cambiano solo il pattern. C'è da decidere:
  - **Come si sceglie**: (1) un kit per genere che cambia tutti i suoni insieme; (2) un suono per traccia, scelto da un elenco diviso per genere; (3) tutti e due, con il preset che carica anche il suo kit. Proposta di Claude: la (3). Marco non ha ancora risposto.
  - **Come sono fatti i suoni**: varianti sintetizzate, che non pesano e funzionano offline, oppure campioni veri (più realistici, qualche MB in più, serve una licenza libera perché il repo è pubblico). I pack di FL Studio in `Documenti/Image-Line` non si possono ridistribuire.

## Note tecniche

- Su questo PC git non ha un'identità configurata. I commit usano lo stesso autore di quelli fatti nel cloud: `git -c user.name=LoopBox -c user.email=loopbox@users.noreply.github.com commit ...`. L'email di Marco non va nel repo, che è pubblico.
- Verifica senza telefono: si apre Edge senza interfaccia (`msedge --headless=new`), con la pagina dentro un iframe di 390 px. Il tutto si lancia da una pagina temporanea nella cartella del progetto, da cancellare dopo. Con `--screenshot` si fanno le schermate. Con `--virtual-time-budget=90000 --autoplay-policy=no-user-gesture-required --dump-dom` si può anche premere Accendi e registrare quali audio suonano. Senza iframe, la finestra senza interfaccia taglia il lato destro della pagina.
- `app.js` è tutto dentro un blocco `{ ... }`. Le funzioni (es. `setTab`) sono raggiungibili da fuori, le costanti (`CLIPS`, `S`) no.
