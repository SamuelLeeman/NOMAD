"""Write a portable preview to stdout, including the GLB and Three.js."""
import base64
from pathlib import Path

root = Path(__file__).resolve().parents[1] / 'preview'
html = (root/'index.html').read_text()
html = html.replace('<script src="training.js"></script>', "<script>" + (root/"training.js").read_text() + "</script>")
css = (root/'deck.css').read_text()
js = (root/'deck.min.js').read_text().replace('</script', r'<\/script')
license_text = (root/'THREE-LICENSE.txt').read_text()
model = base64.b64encode((root/'card.glb').read_bytes()).decode()
html = html.replace('<link rel="stylesheet" href="deck.css">', f'<style>{css}</style>')
print(html.replace('<script src="deck.min.js"></script>', f"""<!--{license_text}-->
<script>window.cardBytes=Uint8Array.from(atob('{model}'), c=>c.charCodeAt(0)).buffer
</script><script>{js}</script>"""))
