"""Original deterministic audio assets: quiet park/indoor beds and short gameplay SFX."""
import numpy as np, wave, subprocess, os
from pathlib import Path
root=Path(__file__).resolve().parent
sr=24000
rng=np.random.default_rng(85029)
def write(name,x):
 x=np.array(x,dtype=float)
 x=np.clip(x,-.96,.96)
 wav=root/(name+'.wav')
 with wave.open(str(wav),'wb') as f:
  f.setnchannels(1);f.setsampwidth(2);f.setframerate(sr);f.writeframes((x*32767).astype('<i2').tobytes())
 subprocess.run(['ffmpeg','-y','-v','error','-i',str(wav),'-codec:a','libmp3lame','-q:a','4',str(root/(name+'.mp3'))],check=True)
 wav.unlink()
def t(sec):return np.arange(round(sr*sec))/sr
def envelope(t,att,dec):return (1-np.exp(-t/max(att,0.001)))*np.exp(-t/dec)
def colored(sec,lo,hi):
 n=round(sec*sr); f=np.fft.rfftfreq(n,1/sr); spec=np.fft.rfft(rng.normal(size=n))
 response=(f/(f+lo+1e-9))**2/(1+(f/hi)**4)
 s=np.fft.irfft(spec*response,n);return s/(np.std(s)+1e-9)
def event(dst,start,snd):
 i=round(start*sr); j=min(len(dst),i+len(snd));dst[i:j]+=snd[:j-i]
def note(freq,duration,amp=0.2,decay=.18):
 x=t(duration);return amp*envelope(x,.004,decay)*(np.sin(2*np.pi*freq*x)+.27*np.sin(2*np.pi*2.02*freq*x)*np.exp(-x/.08))
# Breezy tree canopy and sparse, stylized birdcalls. Circular noise / seamless modulation.
d=24; x=t(d)
park=.035*colored(d,55,420)*(0.86+.14*np.sin(2*np.pi*x/d*3))+.013*colored(d,650,2100)
for start in [1.3,5.8,10.1,15.3,20.9]:
 for off,f in [(0,1950),(.27,2350),(.61,1740)]:
  z=t(.22);freq=f+220*np.sin(2*np.pi*z/.23);phase=2*np.pi*np.cumsum(freq)/sr
  chirp=.073*np.sin(phase)*(np.sin(np.pi*z/.22)**2)
  event(park,start+off,chirp)
write('park',park)
d=19;x=t(d);room=.018*colored(d,60,250)+.008*colored(d,300,1400)
write('indoor',room)
z=t(.09);write('tap',.17*np.sin(2*np.pi*(450*z-420*z*z))*envelope(z,.001,.018)+.065*colored(.09,350,2500)*envelope(z,.001,.022))
z=t(.55);parcel=.105*colored(.55,360,4100)*envelope(z,.02,.14);event(parcel,.13,.11*note(175,.22,.65,.065));write('parcel',parcel)
z=t(.7);cash=.04*colored(.7,450,4500)*envelope(z,.01,.12)
for i,f in enumerate([523.25,659.25,783.99,1046.50]):event(cash,i*.09,note(f,.32,.11,.13))
write('collect',cash)
z=t(.40);cup=np.zeros(len(z));event(cup,0,note(880,.32,.12,.10));event(cup,.086,note(1318.5,.24,.08,.09));write('sale',cup)
