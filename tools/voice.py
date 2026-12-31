import sherpa_onnx,soundfile as sf,numpy as np,json
D='/tmp/tts/kokoro-int8-en-v0_19/'
c=sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=D+'model.int8.onnx',voices=D+'voices.bin',tokens=D+'tokens.txt',data_dir=D+'espeak-ng-data'),num_threads=2))
t=sherpa_onnx.OfflineTts(c)
L=[l.strip() for l in open('script.txt') if l.strip()]
out=[];T=0.15;tl=[];sr=24000
buf=np.zeros(sr*60)
for s in L:
    a=t.generate(s,sid=1,speed=1.08);x=np.array(a.samples);sr=a.sample_rate
    k=np.where(abs(x)>0.012)[0];x=x[max(0,k[0]-600):k[-1]+1800]
    i=int(T*sr);buf[i:i+len(x)]+=x;d=len(x)/sr
    tl.append([round(T,3),round(d,3),s]);T+=d+0.28
E_=T+0.7
sf.write('voice.wav',buf[:int(E_*sr)],sr)
json.dump({'lines':tl,'end':E_},open('tl.json','w'));print(tl,E_)
