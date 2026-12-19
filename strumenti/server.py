"""Server locale per provare LoopBox: python strumenti/server.py [porta]  (da avviare nella cartella del progetto)

A differenza di `python -m http.server` dice al browser di non tenere copie dei file,
così un vocale o un'immagine appena cambiati si vedono e si sentono subito.
"""
import http.server
import sys


class SenzaCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


porta = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
print(f'LoopBox su http://localhost:{porta}')
http.server.ThreadingHTTPServer(('', porta), SenzaCache).serve_forever()
