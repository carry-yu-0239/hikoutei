"""Bundle the player and the three original painted atlases into a single local HTML file."""
from pathlib import Path
from base64 import b64encode
import sys
root=Path(__file__).resolve().parent.parent
s=(root/'index.html').read_text()
for name in ['film.js','score.js','lyrics.js']:
 s=s.replace('<script src="'+name+'"></script>','<script>\n'+(root/name).read_text()+'\n</script>')
for file,mime in [('song.mp3','audio/mpeg'),('Mincho.otf','font/otf'),('city.png','image/png'),('sky.png','image/png'),('depths.png','image/png')]:
 path='assets/'+file
 s=s.replace(path,'data:'+mime+';base64,'+b64encode((root/path).read_bytes()).decode())
s+='\n<!--\n'+(root/'assets/OFL.txt').read_text()+'\n-->\n'
Path(sys.argv[1] if len(sys.argv)>1 else 'Hikoutei.html').write_text(s)
