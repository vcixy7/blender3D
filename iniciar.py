"""Abra o Ateliê 3D no navegador local com Python 3.9 ou posterior."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from webbrowser import open as abrir

RAIZ = Path(__file__).resolve().parent


class Curso(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map,
                      '.mp4': 'video/mp4', '.webp': 'image/webp',
                      '.blend': 'application/octet-stream'}

    def send_head(self):
        arquivo = Path(self.translate_path(self.path)).resolve()
        if (not arquivo.is_relative_to(RAIZ)
                or any(p.startswith('.') for p in arquivo.relative_to(RAIZ).parts)):
            self.send_error(404)
            return
        return super().send_head()

    def list_directory(self, path):
        self.send_error(404)


if __name__ == '__main__':
    if not all((RAIZ / nome).is_file() for nome in ('index.html','curso.json','atelier.js')):
        raise SystemExit('Extraia a pasta completa do curso antes de iniciar.')
    handler = partial(Curso, directory=str(RAIZ))
    try:
        servidor = ThreadingHTTPServer(('127.0.0.1', 8000), handler)
    except OSError:
        raise SystemExit('Porta 8000 ocupada. Feche o outro servidor e tente novamente.')
    with servidor:
        url = 'http://127.0.0.1:8000/'
        print('Ateliê 3D em', url, '  |  Ctrl+C para encerrar', flush=True)
        abrir(url)
        try:
            servidor.serve_forever()
        except KeyboardInterrupt:
            pass

