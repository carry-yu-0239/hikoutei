"""Regenerate the music-control data. Pass the MP3 through FFmpeg, then derive five-band envelopes at 50 Hz and compact scope samples."""
from pathlib import Path
from subprocess import check_output
import numpy as np, scipy.signal as sg, json
root=Path(__file__).resolve().parent.parent
x=np.frombuffer(check_output(['ffmpeg','-loglevel','error','-i',str(root/'assets/song.mp3'),'-vn','-ar','22050','-ac','1','-f','f32le','-']),'f')
f,t,a=sg.stft(x,fs=22050,nperseg=2048,noverlap=2048-441)
a=abs(a)
e=np.array([(a[(f>=l)&(f<h)]**2).sum(0)**.5 for l,h in [(0,99),(99,340),(340,1050),(1050,5000),(5000,11025)]])
e=e/np.percentile(e,99,axis=1,keepdims=True)
vals=np.clip(np.rint(e.T*180),0,255).astype('uint8').ravel().tolist()
b=sg.resample_poly(x,1,10)
b=np.clip(np.rint(b*112),-127,127).astype('int8')
import base64
(root/'score.js').write_text('globalThis.musicData={duration:'+str(len(x)/22050)+',bands:"'+base64.b64encode(bytes(vals)).decode()+'",samples:"'+base64.b64encode(b).decode()+'"};\n')
