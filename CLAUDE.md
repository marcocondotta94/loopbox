# LoopBox

Groovebox per smartphone regalata a Schiosse per il Secret Santa. È una web app statica (HTML/CSS/JS, nessuna build), online su GitHub Pages: https://marcocondotta94.github.io/loopbox/. Repo pubblico `marcocondotta94/loopbox`.

**All'inizio di ogni sessione leggi `docs/stato.md`**: cosa è fatto, cosa aspetta Marco, il prossimo passo. Aggiornalo a fine sessione.

## Struttura

- `index.html`, `style.css`, `app.js`: l'app (sequencer, sintesi dei suoni, amici, loop).
- `amici.js`: l'unico file di configurazione: titolo, dedica, amici, foto e vocali.
- `amici/`: caricature (`<nome>.webp`) e vocali (`<nome>-<breve>.mp3`).
- `strumenti/vocali.py`: trascrive e taglia i vocali di WhatsApp (procedura in `docs/stato.md`).
- `strumenti/server.py`: server locale senza cache su http://localhost:8765.

## Regole

- Commit e push solo quando Marco lo chiede. Un push su `main` va online in circa un minuto.
- Il repo è pubblico: niente dati personali di Marco, né la sua email. L'autore dei commit è `LoopBox <loopbox@users.noreply.github.com>`.
