import json,sys,numpy as np,wave
SR=44100
def env(n,a,d): 
    t=np.arange(n)/SR; return np.minimum(t/a,1)*np.exp(-t/d)
def tone(f,dur,a=.005,d=.3,harm=(1,.3,.1)):
    n=int(dur*SR);t=np.arange(n)/SR
    return sum(h*np.sin(2*np.pi*f*(i+1)*t) for i,h in enumerate(harm))*env(n,a,d)
def lp(x,k=8):
    return np.convolve(x,np.ones(k)/k,'same')
rng=np.random.default_rng(1)
def click():
    n=int(.05*SR);x=rng.standard_normal(n)*env(n,.0005,.004)*.6+tone(1800,.05,.0005,.01,(1,))*.5
    return x
def tick(): return tone(2600,.03,.0005,.006,(1,))*.25+rng.standard_normal(int(.03*SR))*env(int(.03*SR),.0003,.003)*.15
def whoosh():
    n=int(.7*SR);x=lp(rng.standard_normal(n),30);t=np.arange(n)/n
    return x*np.sin(np.pi*t)**2*1.6
def chime(): 
    return tone(1318.5,1.2,.003,.35)*.5+np.pad(tone(1975.5,1.1,.003,.4)*.45,(int(.11*SR),0))[:int(1.2*SR)]
def notif(): 
    return tone(880,.6,.003,.18)*.4+np.pad(tone(1318.5,.6,.003,.25)*.4,(int(.13*SR),0))[:int(.6*SR)]
def music(dur):
    n=int(dur*SR);out=np.zeros(n);bpm=96;beat=60/bpm
    chords=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]]
    bar=beat*4;t=0;i=0
    while t<dur:
        c=chords[i%4];m=int(bar*SR)
        seg=sum(tone(f,bar,.25,1.6,(1,.15)) for f in c)*.12
        s=int(t*SR);e=min(n,s+m);out[s:e]+=seg[:e-s]
        # basse
        bs=tone(c[0]/2,bar,.01,.5,(1,.4))*.25;out[s:e]+=bs[:e-s]
        t+=bar;i+=1
    k=0;t=0
    while t<dur:
        s=int(t*SR);kn=int(.25*SR);tt=np.arange(kn)/SR
        kick=np.sin(2*np.pi*(55+90*np.exp(-tt*30))*tt)*np.exp(-tt*14)*.35
        e=min(n,s+kn);out[s:e]+=kick[:e-s]
        hs=int((t+beat/2)*SR);hn=int(.04*SR)
        if hs+hn<n: out[hs:hs+hn]+=rng.standard_normal(hn)*env(hn,.0005,.008)*.05
        t+=beat
    return lp(out,3)
v=sys.argv[1];c=json.load(open(sys.argv[2]))
dur=c['dur'];n=int(dur*SR);mix=music(dur)*.5
fade=np.ones(n);fl=int(1.2*SR);fade[-fl:]=np.linspace(1,0,fl);mix*=fade
def put(x,t,g=1):
    s=int(t*SR);e=min(n,s+len(x))
    if s<n: mix[s:e]+=x[:e-s]*g
for t in c['taps']: put(click(),t,.9)
for t in c['sfx']['whoosh']: put(whoosh(),t-.2,.5)
for t in c['sfx']['chime']: put(chime(),t,.9)
for t in c['sfx']['notif']: put(notif(),t,.8)
if c['sfx']['type']:
    a,b,k=c['sfx']['type']
    for j in range(k): put(tick(),a+(b-a)*j/k,.8)
mix=mix/np.max(np.abs(mix))*.85
w=wave.open(sys.argv[3],'w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
