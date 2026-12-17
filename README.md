# LoopBox

Mini groovebox per smartphone: beat a 16 passi, melodie, pad dal vivo, loop della chitarra dal microfono e la sezione **Amici** con caricature che parlano.

È una web app statica (HTML/CSS/JS, nessuna build). Si apre dal browser e si può aggiungere alla schermata Home.

## Aggiungere amici e vocali

1. Metti le immagini e gli audio nella cartella `amici/` (meglio mp3; JPG/PNG per le foto).
2. Modifica `amici.js`: un elemento per amico, con `nome`, `foto` e l'elenco `vocali` (`titolo` + `file`).

Se `foto` è `null` compare una faccina disegnata; se `file` è `null` parte una vocina finta.

## Provarla in locale

```bash
python3 -m http.server 8000
```

Poi apri http://localhost:8000. Il microfono funziona solo su `localhost` o su HTTPS (es. GitHub Pages).
