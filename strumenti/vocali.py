"""Trascrive e taglia i vocali di WhatsApp per LoopBox.

Uso:
  python strumenti/vocali.py trascrivi <vocale.ogg>
      Stampa il testo con l'inizio e la fine (in secondi) di ogni parola,
      e il volume nei punti di pausa, per scegliere dove tagliare.

  python strumenti/vocali.py taglia <vocale.ogg> <inizio> <fine> <uscita.mp3>
      Ritaglia [inizio, fine] con brevi dissolvenze, salva un mp3 mono 96k
      e lo ritrascrive, per verificare che contenga solo la frase voluta.

Serve ffmpeg nel PATH e il pacchetto faster-whisper (modello "small").
L'audio viene decodificato con ffmpeg e passato a whisper come array:
la lettura diretta di faster-whisper qui si rompe (versione di PyAV incompatibile).
"""
import subprocess
import sys

import numpy as np

SR = 16000


def leggi(percorso):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', percorso, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True, timeout=120).stdout
    return np.frombuffer(raw, np.float32)


def modello():
    from faster_whisper import WhisperModel
    return WhisperModel('small', device='cpu', compute_type='int8')


def parole(m, audio, margine=0.0):
    if margine:  # un po' di silenzio ai bordi aiuta whisper sui pezzi corti
        z = np.zeros(int(SR * margine), np.float32)
        audio = np.concatenate([z, audio, z])
    segs, _ = m.transcribe(audio, language='it', beam_size=5, word_timestamps=True)
    return [(w.word.strip(), w.start - margine, w.end - margine) for s in segs for w in s.words]


def trascrivi(percorso):
    a = leggi(percorso)
    ws = parole(modello(), a)
    print(f'Durata {len(a) / SR:.2f} s\n')
    print(' '.join(w for w, _, _ in ws), '\n')
    for w, s, e in ws:
        print(f'{s:6.2f}-{e:6.2f}  {w}')
    # pause: tratti di almeno 20 ms sotto -35 dB, i punti migliori per tagliare
    h = SR // 100
    db = 20 * np.log10(np.sqrt(np.mean(a[:len(a) // h * h].reshape(-1, h) ** 2, axis=1)) + 1e-6)
    pause, st = [], None
    for i, v in enumerate(list(db) + [0]):
        if v < -35 and st is None:
            st = i
        elif v >= -35 and st is not None:
            if i - st >= 2:
                pause.append(f'{st / 100:.2f}-{i / 100:.2f}')
            st = None
    print('\nSilenzi (s):', '  '.join(pause))


def taglia(percorso, inizio, fine, uscita):
    inizio, fine = float(inizio), float(fine)
    d = round(fine - inizio, 3)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(inizio), '-t', str(d), '-i', percorso,
                    '-af', f'afade=t=in:d=0.01,afade=t=out:st={d - 0.03:.3f}:d=0.03',
                    '-ac', '1', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '96k', uscita], check=True, timeout=120)
    ws = parole(modello(), leggi(uscita), margine=0.5)
    print(f'{uscita}: {d} s -> "' + ' '.join(w for w, _, _ in ws) + '"')


if __name__ == '__main__':
    if len(sys.argv) == 3 and sys.argv[1] == 'trascrivi':
        trascrivi(sys.argv[2])
    elif len(sys.argv) == 6 and sys.argv[1] == 'taglia':
        taglia(*sys.argv[2:])
    else:
        print(__doc__)
        sys.exit(1)
