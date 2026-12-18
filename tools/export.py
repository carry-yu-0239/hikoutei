"""Sample the same Canvas renderer as index.html. Parallelize in bounded 10-second batches."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from subprocess import Popen,run
import argparse,math
root=Path(__file__).resolve().parent.parent
p=argparse.ArgumentParser()
p.add_argument('--width',type=int,default=1280)
p.add_argument('--fps',type=int,default=30)
p.add_argument('--jobs',type=int,default=3)
p.add_argument('--clean',action='store_true',help='no lyric track burned in')
p.add_argument('--dir',default='frames')
p.add_argument('--output',default='Hikoutei.mp4')
p.add_argument('--start',type=int,default=0)
p.add_argument('--end',type=int)
p.add_argument('--assemble',action='store_true')
a=p.parse_args()
n=math.ceil(260.89333333333*a.fps)
out=Path(a.dir).resolve()
out.mkdir(parents=True,exist_ok=True)
def render(segment):
 x,y=segment
 filename=out/f'{x:06}.mp4'
 renderer=Popen(['node',str(root/'tools/renderer.cjs'),'render','-',str(x),str(y),str(a.fps),str(a.width),'off' if a.clean else 'on'],stdout=-1)
 command=['ffmpeg','-nostdin','-v','error','-y','-threads','1','-f','rawvideo','-pixel_format','rgba','-video_size',f'{a.width}x{a.width*9//16}','-framerate',str(a.fps),'-i','pipe:0','-filter_threads','1','-vf','scale=out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-threads','2','-preset','veryfast','-crf','17','-g',str(a.fps*2),'-bf','2',str(filename)]
 code=run(command,stdin=renderer.stdout).returncode
 renderer.stdout.close()
 if renderer.wait() or code: raise RuntimeError(f'Segment {x} failed')
 print(f'Done {x}–{y}',flush=True)
step=10*a.fps
end=a.end or n
if not a.assemble:
 with ThreadPoolExecutor(max_workers=a.jobs) as pool:
  list(pool.map(render,[(x,min(x+step,end)) for x in range(a.start,end,step)]))
if a.assemble or (a.start==0 and end==n):
 files=sorted(out.glob('[0-9][0-9][0-9][0-9][0-9][0-9].mp4'))
 (out/'files.txt').write_text(''.join("file '"+f.name+"'\n" for f in files))
 run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',str(out/'files.txt'),'-i',str(root/'assets/song.mp3'),'-map','0:v','-map','1:a:0','-map_metadata','-1','-c:v','copy','-c:a','aac','-b:a','224k','-movflags','+faststart',a.output],check=True)
