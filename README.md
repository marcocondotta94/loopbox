# LoopBox

Mini groovebox per smartphone: beat a 16 passi, melodie, drum machine dal vivo e la sezione **Fioi** con le caricature degli amici che parlano.

È una web app statica (HTML/CSS/JS, nessuna build). Si apre dal browser e si può aggiungere alla schermata Home.

## Aggiungere amici e vocali

1. Metti le immagini e gli audio nella cartella `amici/` (meglio mp3; JPG/PNG per le foto).
2. Modifica `amici.js`: un elemento per amico, con `nome`, `foto` e l'elenco `vocali` (`titolo` + `file`).

Se `foto` è `null` compare una faccina disegnata; se `file` è `null` parte una vocina finta.

## Provarla in locale

```bash
python strumenti/server.py
```

Poi apri http://localhost:8765 (il server non tiene copie in cache, così le modifiche si vedono subito).
