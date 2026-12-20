"""Bocca aperta per l'animazione dei vocali.

    python strumenti/bocca.py "<immagine Gemini>" <nome> [--tutta]

Prende l'immagine con la bocca aperta fatta da Gemini partendo da amici/<nome>.webp,
la allinea a quella (cerca il bordo scuro del cerchio), e da lei prende solo la zona
della bocca, sfumata ai bordi: il resto del viso resta identico, così quando l'app
alterna le due immagini si muove solo la bocca. Scrive amici/<nome>-bocca.webp
e un'anteprima affiancata in strumenti/anteprima-bocca.png (da non committare).

Con --tutta usa l'immagine di Gemini intera (sempre allineata): serve quando Gemini
ha cambiato qualcosa anche fuori dalla bocca, es. ha tolto il fungo che Schiosse
tiene fra i denti, e prendendo solo la bocca ne resterebbero dei pezzi sospesi.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

DIR = Path(__file__).resolve().parent.parent


def cerchio(img):
    """Riquadro del cerchio: il primo e l'ultimo pixel scuro sulla riga e la colonna centrali."""
    a = np.asarray(img.convert('RGB')).astype(int).sum(2)
    h, w = a.shape
    riga = np.where(a[h // 2] < 250)[0]
    col = np.where(a[:, w // 2] < 250)[0]
    return riga.min(), col.min(), riga.max() + 1, col.max() + 1


def main():
    src, nome, tutta = sys.argv[1], sys.argv[2], '--tutta' in sys.argv[3:]
    chiusa = Image.open(DIR / 'amici' / f'{nome}.webp').convert('RGBA')
    W, H = chiusa.size
    aperta = Image.open(src).convert('RGB')
    aperta = aperta.crop(cerchio(aperta)).resize((W, H), Image.LANCZOS)

    a = np.asarray(chiusa).astype(int)[..., :3]
    b = np.asarray(aperta).astype(int)
    diff = np.abs(a - b).sum(2) > 90
    # solo la zona della bocca: metà bassa del viso, al centro
    zona = np.zeros_like(diff)
    zona[int(H * .5):int(H * .82), int(W * .28):int(W * .72)] = True
    ys, xs = np.where(diff & zona)
    if not len(xs):
        sys.exit('Nessuna differenza nella zona della bocca: è l\'immagine giusta?')
    pad = 10
    x0, x1, y0, y1 = xs.min() - pad, xs.max() + pad, ys.min() - pad, ys.max() + pad
    print(f'bocca: x {x0}-{x1}, y {y0}-{y1} (su {W}x{H})')

    if tutta:
        maschera = Image.new('L', (W, H), 255)
    else:
        maschera = Image.new('L', (W, H), 0)
        ImageDraw.Draw(maschera).ellipse((x0, y0, x1, y1), fill=255)
        maschera = maschera.filter(ImageFilter.GaussianBlur(6))

    out = chiusa.copy()
    out.paste(aperta.convert('RGBA'), (0, 0), maschera)
    out.putalpha(chiusa.getchannel('A'))
    dest = DIR / 'amici' / f'{nome}-bocca.webp'
    out.save(dest, quality=90)
    print('scritto', dest.relative_to(DIR))

    prova = Image.new('RGBA', (W * 2, H), 'white')
    prova.paste(chiusa, (0, 0), chiusa)
    prova.paste(out, (W, 0), out)
    prova.save(DIR / 'strumenti' / 'anteprima-bocca.png')


if __name__ == '__main__':
    main()
