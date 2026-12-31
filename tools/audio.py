import numpy as np,soundfile as sf,json
sr=48000;tl=json.load(open('tl.json'));L=[l[0]-.12 for l in tl['lines']];L[0]=0;n=int(tl['end']*sr)
v,s0=sf.read('voice.wav');v=np.interp(np.arange(n)/sr,np.arange(len(v))/s0,v,right=0);v/=abs(v).max()
rng=np.random.default_rng(3);m=np.zeros(n+sr*3);fx=np.zeros(n+sr*3)
def add(b,t,x,a):i=int(max(t,0)*sr);j=min(len(b),i+len(x));b[i:j]+=a*x[:j-i]
tt=lambda d:np.arange(int(d*sr))/sr
def pl(f,d=.5):t=tt(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)*np.exp(-9*t)+.15*np.sin(6*np.pi*f*t)*np.exp(-15*t))*np.exp(-6*t)*np.minimum(1,t*300)
def kick():t=tt(.25);return np.sin(2*np.pi*(48*t+5*(1-np.exp(-28*t))))*np.exp(-13*t)
def hat():t=tt(.05);return np.diff(rng.normal(size=len(t)+1))*np.exp(-90*t)
import sys;b=60/float(sys.argv[1] if len(sys.argv)>1 else 116);ch=[[48,55,60,64],[57,60,64,69],[53,57,60,65],[55,59,62,67]];hz=lambda k:440*2**((k-69)/12)
T=0;k=0
while T<tl['end']:
    c=ch[(k//4)%4]
    if k%4==0:
        d=4*b;t=tt(d);env=np.minimum(1,t*4)*np.minimum(1,(d-t)*4)
        for q in c:add(m,T,np.sin(2*np.pi*hz(q)*t)*env,.045)
    add(m,T,pl(hz(c[0]-12),.5),.24);add(m,T,kick(),.4)
    for e in(0,1):add(m,T+e*b/2,pl(hz(c[(k*2+e*3)%4]+12)),.12)
    add(m,T+b/2,hat(),.035);T+=b;k+=1
def whoosh(d=.45):
    x=rng.normal(size=int(d*sr));x=np.convolve(x,np.ones(24)/24,'same');return x*np.sin(np.pi*np.arange(len(x))/len(x))**2*3
def crk(d=.7):
    x=np.zeros(int(d*sr))
    for p in np.sort(rng.random(26)**1.4)*(d-.06):
        i=int(p*sr);q=rng.normal(size=int(.035*sr))*np.exp(-np.arange(int(.035*sr))/sr*150);x[i:i+len(q)]+=q
    return x
pop=lambda:(lambda t:np.sin(2*np.pi*(420*t+900*t*t))*np.exp(-28*t))(tt(.14))
for x in L[1:]:add(fx,x-.2,whoosh(),.16)
clang=lambda:(lambda t:sum(np.sin(2*np.pi*f*t)*np.exp(-q*t) for f,q in((410,7),(983,9),(1570,12),(2320,16))))(tt(.6))
ding=lambda:pl(hz(81),1)
# sfx.txt lines: <scene number from 0> <seconds into scene> <whoosh|crack|pop|clang|ding|kick> <volume>
S={'whoosh':whoosh,'crack':crk,'pop':pop,'clang':clang,'ding':ding,'kick':kick}
import os
for l in open('sfx.txt') if os.path.exists('sfx.txt') else []:
    q=l.split()
    if len(q)==4:add(fx,L[int(q[0])]+float(q[1]),S[q[2]](),float(q[3]))
e=np.convolve(abs(v),np.ones(4800)/4800,'same');duck=1-.55*np.clip(e*8,0,1)
x=.8*v+.55*m[:n]*duck+.7*fx[:n];f=int(.5*sr);x[-f:]*=np.linspace(1,0,f)**.6
sf.write('mix.wav',np.tanh(x)*.95,sr)
