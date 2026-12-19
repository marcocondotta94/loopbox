# Stato

Aggiornato al **2026-12-19**.

## Cos'è

LoopBox è il regalo di Secret Santa per **Schiosse**: una groovebox per smartphone (beat a 16 passi, melodie, pad, loop della chitarra) con la sezione **Amici**, dove le caricature degli amici fanno sentire i loro vocali. È online su https://marcocondotta94.github.io/loopbox/ (GitHub Pages pubblica da `main` circa un minuto dopo il push).

## Fatto

- Le 15 caricature, fatte con Gemini, sono in `amici/<nome>.webp`: ritagliate tonde su fondo trasparente, 400 px. In `amici.js` c'è per primo Schiosse, il festeggiato (richiesta di Marco), poi gli altri in ordine alfabetico: Biggie, Della, Fabri, Fracca, Goat, Ivano, Marciotto, Mbare, Renato, Seba, Ser, Strippola, Tasso, Vongola. Commit `91aeac7` e `b865125`, già online.
- La schermata iniziale mostra tutti gli amici in cerchio, con Schiosse (`festeggiato: true` in `amici.js`) grande al centro. Commit `91aeac7`.
- Schiosse ha tre vocali, ritagliati dal suo vocale WhatsApp del 19 dicembre (`Download/WhatsApp Audio 2026-12-19 at 19.44.48.ogg`, 27 s):

  | Pulsante | File | Tratto del vocale (s) | Cosa dice |
  |---|---|---|---|
  | Mi merito tutti gli insulti | `amici/schiosse-insulti.mp3` | 6,72–8,85 | "mi merito tutti gli insulti del mondo" |
  | Sono un coglione | `amici/schiosse-lo-so.mp3` | 5,06–6,62 | "Io lo so che sono un coglione" |
  | …e sono un coglione | `amici/schiosse-e-sono.mp3` | 23,87–26,02 | "e sono un coglione" |

  Marco ha chiesto di tenere solo le parti in cui Schiosse si auto insulta. Il pezzo degli insulti all'inizio comprendeva tutta la frase (5,06–8,85); Marco ha chiesto di tenere solo "mi merito tutti gli insulti del mondo" e di metterlo per primo: è quello che parte toccando la faccia, ed è anche il vocale predefinito della traccia Voce 1 del beat (`0:0`).
- Ora l'app ricontrolla col server ogni vocale quando lo carica (`fetch(v.file, { cache: 'no-cache' })` in `app.js`). Prima un vocale cambiato poteva restare quello vecchio, preso dalla cache del browser, anche ricaricando con Ctrl+F5: è successo a Marco con il pezzo "Mi merito".

**Non ancora in git** (aspetta l'ok di Marco per commit e push): i tre vocali di Schiosse, Schiosse per primo in `amici.js`, la correzione della cache in `app.js`, `strumenti/`, `docs/` e `CLAUDE.md`.

## Prossimo passo

1. **Marco deve verificare il pezzo "Mi merito tutti gli insulti"**: dopo la correzione della cache non l'ha ancora riascoltato. Si avvia il server (`python strumenti/server.py`), si apre http://localhost:8765, si preme Accendi e si va su Amici. Se l'attacco è troppo brusco, anticipare l'inizio di qualche centesimo: da 6,70 in giù si sente la "e" di prima.
2. Commit e push dei vocali di Schiosse, se Marco è d'accordo.
3. **I vocali degli altri amici.** Per ora hanno un solo "Vocale 1" con la vocina finta (`file: null`). Marco li scarica da WhatsApp nei Download. Per ogni vocale servono l'amico, quali frasi tenere e il titolo del pulsante. Procedura qui sotto.

## Come si preparano i vocali

1. `python strumenti/vocali.py trascrivi "<vocale.ogg>"` stampa il testo, l'inizio e la fine di ogni parola e gli intervalli di silenzio.
2. Si sceglie il taglio: l'inizio e la fine vanno dentro un silenzio, o almeno nel punto più basso fra due parole. I tempi di whisper sono approssimativi di qualche centesimo.
3. `python strumenti/vocali.py taglia "<vocale.ogg>" <inizio> <fine> amici/<nome>-<breve>.mp3` taglia il pezzo e lo ritrascrive. Se la ritrascrizione mostra parole in più (es. una "e" all'inizio), si sposta il taglio e si ripete.
4. Si aggiunge il pezzo in `amici.js`: `{ titolo: '<scritta sul pulsante>', file: 'amici/<nome>-<breve>.mp3' }`.

Cose da sapere:
- Claude non può ascoltare l'audio: tutto passa dalla trascrizione. Su un pezzo corto whisper può capire male parole che nel vocale intero capiva bene (ha sentito "mi marito" invece di "mi merito"), quindi il controllo finale lo fa Marco ascoltando.
- L'app toglie da sola il silenzio ai bordi e normalizza il volume (`tidy` in `app.js`), quindi non serve farlo nel file.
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
