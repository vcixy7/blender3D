"""Atualiza os dados para abertura local depois de uma edição no currículo."""
from pathlib import Path
import json
raiz = Path(__file__).resolve().parent
def ler(caminho):
    dados = (raiz / caminho).read_text(encoding="utf-8")
    json.loads(dados)
    return dados
if __name__ == "__main__":
    curso = ler("curso.json")
    malhas = ler("media/academia/malhas.json")
    (raiz / "leitura-local.js").write_text(
        "// Cópia para abrir a pasta sem um servidor. Gere novamente após editar os dados.\n"
        + "const localCourse=" + curso + ";\nconst localMeshes=" + malhas + ";\n",
        encoding="utf-8"
    )
