# Stato

Aggiornato al **2026-12-20**.

## Cos'è

LoopBox è il regalo di Secret Santa per **Schiosse** (soprannome: **Cholo**): una groovebox per smartphone (beat a 16 passi, melodie, drum machine) con la sezione **Fioi** (nel codice ancora `amici`), dove le caricature degli amici fanno sentire i loro vocali. È online su https://marcocondotta94.github.io/loopbox/ (GitHub Pages pubblica da `main` circa un minuto dopo il push).

## Fatto

- Le 15 caricature, fatte con Gemini, sono in `amici/<nome>.webp`: ritagliate tonde su fondo trasparente, 400 px. In `amici.js` c'è per primo Schiosse, il festeggiato (richiesta di Marco), poi gli altri in ordine alfabetico: Biggie, Della, Fabri, Fracca, Goat, Ivano, Marciotto, Mbare, Renato, Seba, Ser, Strippola, Tasso, Vongola. Commit `91aeac7` e `b865125`, già online.
- La schermata iniziale mostra tutti gli amici in cerchio, con Schiosse (`festeggiato: true` in `amici.js`) grande al centro. Commit `91aeac7`.
- **Titolo: Choloopstation**, gioco di parole fra Cholo e Loop Station (`titolo` e `gioco` in `amici.js`). Su due righe, CHOLOOP / STATION: "CHO" arancio, "OP STATION" menta, le lettere in comune "LO" metà arancio sopra e metà menta sotto (`titleHTML` in `app.js`, classi `.tA` `.tAB` `.tB` in `style.css`; le lettere in comune le trova da sé). Anche in `<title>` e `manifest.webmanifest`. Il repo e l'indirizzo restano `loopbox`.
- **La scheda Pad si chiama Drum Machine** (richiesta di Marco; nel codice resta `pad`). Con 4 schede ci sta su una riga; se andasse a capo, le icone della barra sono allineate in alto e restano in fila. Lo strumento "Pad" della Melodia è un'altra cosa e resta così.
- **La scheda Amici si chiama Fioi** (pulsante in basso) e il titolo dentro è "I Fioi". Resta "amici" nel preset "Remix degli amici": chiesto a Marco se cambiarlo, non ha risposto.
- **Vocali veri**, tagliati dai vocali WhatsApp di Marco del 19 e 20 dicembre (in `Download/`). Il numero è quello del pulsante; il primo è anche quello che parte toccando la faccia e Schiosse 1 è il vocale della traccia Voce 1 del beat. I titoli in `amici.js` non si vedono nell'app, servono da promemoria.

  | Amico | Vocali, in ordine |
  |---|---|
  | Schiosse | 1 "io lo so che sono un coglione" · 2 "mi merito tutti gli insulti del mondo" · 3 "e sono un coglione" · 4 "sono il solito rincoglionito" |
  | Biggie | 1 "Oh Giorgio" · 2 "smettila di fare il cretino in montagna" · 3 "datti una reffata va là" (partito dopo la "e" attaccata) |
  | Della | 1 "mi hai rotto i coglioni" · 2 "capisci?" |
  | Fabri | 1 "ma quanto ebete bisogna essere" · 2 suono senza parole · 3 "non so neanche come descriverti" · 4 suono senza parole (i suoni: tagliato solo il silenzio iniziale). L'1 e il 3 li ha aggiunti un'altra sessione il 20 dicembre alle 11:29 |
  | Fracca | 1 "Ma Areo, sveglia!" |
  | Goat | 1 "TE!" (urlo) · 2 "Sì o no?" |
  | Ivano | 1 "Dai!" (urlo) · 2 verso tipo "ciao" · 3 "Areo ma quindia" · 4 verso · 5 "TE!" (urlo) · 6 verso. I tre versi alternati, mai consecutivi (richiesta di Marco) |
  | Marciotto | 1 "Areo ma… T-R-F?" · 2 "Schiosse!" |
  | Seba | 1 "Areo reffati" · 2 "sei proprio un rincoglionito" · 3 "dici solo cagate" |
  | Ser | 1 "…dovresti semplicemente andare a fare nel culo, basta" · 2 "ma che testa di cazzo devi avere" · 3 suono senza parole |
  | Strippola | 1 "Diocan!", vocale intero |
  | Tasso | 1 "no sta tanto rompar i coioni" · 2 "tu parli così solo perché… ecco" |
  | Vongola | 1 "oh ciao, no, ma sei mongolo?" · 2 "vai svegliati, oh" |

  | Mbare | 1: suono senza parole, era il vocale 2 di Fabri (spostato su richiesta di Marco) |
  | Renato | 1: vocale intero, come chiesto da Marco (whisper non capisce il dialetto) |

  Tutti i 15 amici hanno almeno un vocale vero: la vocina finta non si sente più.
- **Nella scheda Fioi i pulsanti dei vocali mostrano solo il numero** (1, 2, 3…), non il titolo; anche il fumetto mentre parla mostra il numero (nascosto se l'amico ha un solo vocale). Nel menu dei vocali del Beat c'è "Nome 1", "Nome 2"… (`vocName` in `app.js`). Richiesta di Marco.
- **Un vocale alla volta**: un vocale fatto partire a mano (faccia, numero, casuale, anteprima nel Beat) ferma quello che stava suonando (`solo` e `quiet` in `app.js`). Le tracce Voce 1 e Voce 2 del beat invece si possono ancora sovrapporre: se Marco vuole, si estende anche a loro.
- **Volume dei vocali** (Marco: sopra la base non si sentivano). `tidy` in `app.js` porta il volume medio della voce a circa -12 dB (non più il picco), con un limitatore sui picchi e al massimo +12 dB: prima i vocali andavano da -10 a -21 dB, ora quasi tutti -12/-13 (i suoni di Fabri -15/-16, per il tetto). In più, quando un amico parla a mano, batteria e synth scendono di circa 7 dB e poi risalgono (`duck`); le tracce Voce del beat no, per non far pompare il ritmo.
- **La bocca si muove mentre parlano** (idea di Marco). Per ogni amico c'è una seconda immagine con la bocca aperta, `amici/<nome>-bocca.webp`, indicata in `amici.js` con `bocca:`; ce l'hanno tutti e 15. Nella scheda Fioi le due immagini si alternano seguendo il volume del vocale: aperta sulle sillabe, chiusa nelle pause e nei cali, e dopo 160 ms aperta si chiude un attimo (`envelope`, `mouth`, `lips` in `app.js`, ogni 40 ms). Nella schermata iniziale le facce restano ferme. Le immagini aperte le fa Marco con Gemini (Nano Banana) partendo dalla caricatura; procedura qui sotto.
  - **Mbare**: la caricatura originale aveva già i denti, quindi Marco ha fatto anche una versione a bocca chiusa, che ora è `mbare.webp`.
  - **Schiosse**: la versione che parla è diversa anche fuori dalla bocca (fungo in mano invece che fra i denti, occhi dritti), quindi si alterna l'immagine intera (`--tutta`): il fungo salta fra bocca e mano. A Marco va bene così. Se un giorno non gli piace: fare con Gemini la stessa immagine a bocca chiusa e usarla come `schiosse.webp`.
- **Tolta la scheda Loop** (looper della chitarra dal microfono, con metronomo e calibrazione del ritardo): a Marco sembrava troppo. Tolto anche il codice, non solo il pulsante; nella schermata iniziale la dedica è solo "Buon Secret Santa!" e il pulsante si chiama "Suona!" (prima "Accendi"); tolto anche "Alza il volume. Su iPhone togli il silenzioso." Richieste di Marco Se servisse, è nel commit `b1ba2fd`.
- **Latenza** (Marco: i suoni partono un po' dopo il tocco e la grafica non è a tempo col play):
  - La grafica (passo che si accende, bocca degli amici, registrazione dalla Drum Machine) seguiva `ctx.currentTime`, che è avanti rispetto a quello che si sente del ritardo d'uscita del telefono (su Android 50-100 ms). Ora segue `heard()` in `app.js`: `getOutputTimestamp`, o in mancanza `currentTime` meno `outputLatency` e `baseLatency`.
  - Nelle griglie di Beat e Melodia (e sui nomi delle tracce) il suono partiva al rilascio del dito (`click`): ora parte quando si appoggia (`pointerdown`). La cella invece cambia ancora al rilascio, così trascinando per scorrere non si scrive niente. Pad e tasti erano già su `pointerdown`.
  - Il ritardo fra tocco e suono che resta è quello dell'audio di Android (`latencyHint: 'interactive'` è già il minimo): da codice non si toglie. Da verificare sul telefono di Marco se ora va meglio.
- **Vocali che non si caricano**: sul telefono di Marco (Android, Chrome) una volta Biggie 3 è uscito con la vocina finta; ricaricando andava. Il file era a posto: era un download fallito. Ora ogni vocale si riprova fino a 3 volte, con 10 s al massimo per tentativo, prima della vocina finta (`loadClips`).
- **Melodia**: i nomi delle note a sinistra della griglia sono tasti che fanno sentire la nota senza scriverla. Marco aveva chiesto una tastiera stile FL Studio, poi ha preferito tenere le 8 righe della scala per semplicità.
- L'app ricontrolla col server ogni vocale quando lo carica (`fetch(v.file, { cache: 'no-cache' })` in `app.js`), così un vocale cambiato non resta quello vecchio nella cache del browser.

- **Biglietto da stampare** con il QR che apre l'app, nella cartella `biglietto/`, che git ignora perché il repo è pubblico: `biglietto-A6.pdf` (10,5 × 14,8 cm, per una busta C6) e `biglietto-A4.pdf` (lo stesso biglietto al centro di un A4, con i segni di taglio). Stile dell'app, con un filo di luci, stelle, neve, alberello, pacco e agrifoglio, e il testo dettato da Marco; al posto del titolo Choloopstation, che Marco ha voluto togliere, c'è "BUON / NATALE" nello stesso stile (l'A6 è quello da mandare all'edicola). Si rifà con `python biglietto/crea.py` partendo da `biglietto/modello.html` (usa Chrome senza interfaccia; il QR si controlla con `cv2.QRCodeDetector`). Le lettere "LO" metà arancio e metà menta qui sono due copie sovrapposte con `clip-path`, perché il `background-clip:text` dell'app nel PDF viene male.

Online: vocali di Schiosse e correzione della cache (commit `83bca96`), documenti e strumenti (`13d4753`), vocali degli amici, numeri e un vocale alla volta (`41f11d7`), volume e tasti delle note (`838a68b`); titolo Choloopstation, Fioi e vocali del 20 dicembre (`0f4f074`); bocca che si muove e vocale di Mbare (`b1ba2fd`).

## Prossimo passo

1. **Magari un vocale con parole per Mbare**, e altri vocali se Marco ne trova: li scarica da WhatsApp nei Download e dice cosa tenere. Procedura qui sotto.
2. Eventuali ritocchi chiesti da Marco ascoltando dal telefono (tagli, ordine, volume).
3. Da decidere: "amici" nel preset "Remix degli amici" (vedi sopra); più suoni di batteria (Idee aperte).

## Come si preparano i vocali

0. I vocali scaricati da WhatsApp si chiamano `WhatsApp Audio <data> at <ora>.ogg` **oppure `WhatsApp Ptt <data> at <ora>.ogg`**: cercarli tutti e due (`ls -t ~/Downloads/WhatsApp*.ogg`). "L'ultimo" = il più recente.
1. `python strumenti/vocali.py trascrivi "<vocale.ogg>"` stampa il testo, l'inizio e la fine di ogni parola e gli intervalli di silenzio.
2. Si sceglie il taglio: l'inizio e la fine vanno dentro un silenzio, o almeno nel punto più basso fra due parole. I tempi di whisper sono approssimativi di qualche centesimo.
3. `python strumenti/vocali.py taglia "<vocale.ogg>" <inizio> <fine> amici/<nome>-<breve>.mp3` taglia il pezzo e lo ritrascrive. Se la ritrascrizione mostra parole in più (es. una "e" all'inizio), si sposta il taglio e si ripete.
4. Si aggiunge il pezzo in `amici.js`: `{ titolo: '<promemoria>', file: 'amici/<nome>-<breve>.mp3' }`. L'ordine nell'elenco è il numero del pulsante.

Cose da sapere:
- Claude non può ascoltare l'audio: tutto passa dalla trascrizione. Su un pezzo corto whisper può capire male parole che nel vocale intero capiva bene (ha sentito "mi marito" invece di "mi merito"), quindi il controllo finale lo fa Marco ascoltando.
- L'app toglie da sola il silenzio ai bordi e normalizza il volume (`tidy` in `app.js`), ma Marco preferisce che il file parta già da dove inizia il suono: quando chiede di togliere il silenzio iniziale, si parte un paio di centesimi prima del suono e si lascia la fine.
- Spesso prima della voce c'è un rumore basso (respiro, telefono): Marco vuole che il pezzo parta dalla parola, non dal rumore. Per distinguerli serve guardare volume e centroide spettrale ogni 10–20 ms (numpy su `vocali.leggi`): la voce o la "s" hanno un salto netto di volume o di frequenza.
- Fruscio acuto (centroide 3–5 kHz) non vuol dire sempre "s": anche la "t" lo fa. Su Seba ho scambiato la "t" di "reffa-ti" per la "s" di "sei" e il pezzo è partito da "ti". Quando due parole sono attaccate, provare il taglio e controllare che la ritrascrizione non inizi con la sillaba di prima.
- Sui versi e sugli urli senza parole whisper inventa frasi ("Sottotitoli a cura di…", "Ciao!", "TURN!"): i tagli si fanno guardando il volume.
- Si usa mp3, perché i `.opus` di WhatsApp non vanno su tutti gli iPhone.
- I pezzi corti (1-4 s) funzionano meglio nel beat (tracce Voce 1 e Voce 2).

## Come si fa la bocca aperta

1. Marco chiede a Gemini, allegando la caricatura attuale: "Stessa identica immagine, cambia solo la bocca: aperta come se stesse parlando. Non cambiare nient'altro." Gemini tiene il resto quasi al pixel.
2. Le immagini scaricate si chiamano `Gemini_Generated_Image_<codice>.jpeg` o `Gemini_Generated_Image (<n>).jpeg` e non dicono di chi sono: si abbinano confrontandole con tutte le `amici/<nome>.webp` dopo averle allineate (funzione `cerchio` di `strumenti/bocca.py`, poi la quota di pixel diversi: sotto 0,1 è lui, gli altri stanno sopra 0,15). Capita che Marco scarichi due volte la stessa.
3. `python strumenti/bocca.py "<immagine>" <nome>` scrive `amici/<nome>-bocca.webp` prendendo solo la zona della bocca, sfumata, e un'anteprima affiancata in `strumenti/anteprima-bocca.png` (ignorata da git): guardarla prima di dire che va bene. Con `--tutta` prende l'immagine intera, per quando Gemini ha cambiato altro (vedi Schiosse).
4. In `amici.js` si aggiunge `bocca: 'amici/<nome>-bocca.webp'`.

## Idee aperte

- **Più suoni di batteria, divisi per genere** (house, techno, hip hop, trap): Marco l'ha chiesto, la discussione è ferma alla prima domanda. Oggi ogni traccia ha un solo suono, sintetizzato dal codice (`DRUM` in `app.js`), e i preset cambiano solo il pattern. C'è da decidere:
  - **Come si sceglie**: (1) un kit per genere che cambia tutti i suoni insieme; (2) un suono per traccia, scelto da un elenco diviso per genere; (3) tutti e due, con il preset che carica anche il suo kit. Proposta di Claude: la (3). Marco non ha ancora risposto.
  - **Come sono fatti i suoni**: varianti sintetizzate, che non pesano e funzionano offline, oppure campioni veri (più realistici, qualche MB in più, serve una licenza libera perché il repo è pubblico). I pack di FL Studio in `Documenti/Image-Line` non si possono ridistribuire.

## Note tecniche

- Su questo PC git non ha un'identità configurata. I commit usano lo stesso autore di quelli fatti nel cloud: `git -c user.name=LoopBox -c user.email=loopbox@users.noreply.github.com commit ...`. L'email di Marco non va nel repo, che è pubblico.
- Verifica senza telefono: si apre Edge (o Chrome, `C:/Program Files/Google/Chrome/Application/chrome.exe`, quando Edge si sta aggiornando e non parte: succede, e il comando esce senza fare niente) senza interfaccia (`msedge --headless=new`), con la pagina dentro un iframe di 390 px. Il tutto si lancia da una pagina temporanea nella cartella del progetto, da cancellare dopo. Con `--screenshot` si fanno le schermate. Con `--virtual-time-budget=90000 --autoplay-policy=no-user-gesture-required --dump-dom` si può anche premere Accendi e registrare quali audio suonano. Senza iframe, la finestra senza interfaccia taglia il lato destro della pagina.
- Nel browser senza interfaccia con `--virtual-time-budget` un `fetch` che parte dopo un timer non finisce mai (il caricamento resta a 34/35): non è un errore dell'app. Con `--timeout` al posto del tempo simulato i timer non scattano.
- Nel browser senza interfaccia l'orologio audio (`ctx.currentTime`) resta a 0 e `requestAnimationFrame` non scatta: le animazioni legate all'audio non si vedono, si controllano le sequenze calcolate (es. `mouth(playClip.src.buffer)` dalla pagina di prova) e Marco guarda il risultato vero.
- `app.js` è tutto dentro un blocco `{ ... }`. Le funzioni (es. `setTab`) sono raggiungibili da fuori, le costanti (`CLIPS`, `S`) no.
