SHOW={'a hundred times':'100 times'};
const fr=x=>x-Math.floor(x),hs=i=>fr(Math.sin(i*127.1+3.7)*43758.5453);
const VI='#b79bff',EL='#8fe9ff';
function halo(x,y,r,c,a=1){if(r<1||a<=0)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(.35,`rgba(${c},${a*.45})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function disc(x,y,r,c,ln=0,lc=C.ink){if(r<1)return;g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill();if(ln){g.lineWidth=ln;g.strokeStyle=lc;g.stroke()}}
function grad(y0,y1,st){const q=g.createLinearGradient(0,y0,0,y1);st.forEach((c,i)=>q.addColorStop(i/(st.length-1),c));g.fillStyle=q;g.fillRect(0,0,W,H)}
function line(p,c,w){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()}
const night=()=>grad(0,1500,['#121a3c','#26336a','#3d4f86']);
// branching discharge from a tip, redrawn 14 times a second
function spark(x,y,a,len,sd,t,al=1,n=4){if(al<=0)return;const f=Math.floor(t*14)+sd*31;g.save();g.globalAlpha=al;halo(x,y,len*1.15,'165,120,255',.75);for(let b=0;b<n;b++){const A=a+(n>1?(b/(n-1)-.5)*1.25:0)+(hs(f+b*7)-.5)*.35,L=len*(.6+.4*hs(f+b*13)),p=[[x,y]];for(let j=1;j<=7;j++){const u=j/7,o=(hs(f*3+b*17+j*5)-.5)*len*.2;p.push([x+Math.cos(A)*L*u-Math.sin(A)*o,y+Math.sin(A)*L*u+Math.cos(A)*o])}line(p,VI,Math.max(4,len*.06));line(p,'#fff',Math.max(2,len*.025));const m=p[4],B=A+(hs(f+b)>.5?.7:-.7);line([m,[m[0]+Math.cos(B)*L*.3,m[1]+Math.sin(B)*L*.3]],'#e3d8ff',Math.max(2,len*.022))}disc(x,y,Math.max(3,len*.05),'#fff');g.restore()}
// stranded cable, close up
function cable(y,R,old=0,x0=-40,x1=W+40){const q=g.createLinearGradient(0,y-R,0,y+R);(old?['#8d938f','#a9aea8','#7a807d','#454c4f']:['#f3f8fb','#ffffff','#b9c6cf','#63727f']).forEach((c,i)=>q.addColorStop([0,.28,.62,1][i],c));g.fillStyle=q;g.fillRect(x0,y-R,x1-x0,2*R);g.save();g.beginPath();g.rect(x0,y-R,x1-x0,2*R);g.clip();const w=R*.95;for(let x=x0-R*2;x<x1+R*2;x+=w){g.strokeStyle=old?'rgba(40,46,48,.6)':'rgba(40,58,76,.55)';g.lineWidth=Math.max(3,R*.08);g.beginPath();g.moveTo(x,y+R);g.bezierCurveTo(x+R*.35,y+R*.3,x+R*.65,y-R*.3,x+R,y-R);g.stroke()}if(old)for(let i=0;i<90;i++){g.globalAlpha=.35;disc(x0+hs(i)*(x1-x0),y-R+hs(i+99)*2*R,2+hs(i+7)*R*.07,i%2?'#4b5250':'#c9cdc4')}g.restore();line([[x0,y-R],[x1,y-R]],C.ink,Math.max(4,R*.07));line([[x0,y+R],[x1,y+R]],C.ink,Math.max(4,R*.07))}
// hanging drop: (x,y) on the cable's lower edge; k 0 round .. 1 pulled to a point. returns tip y
function drop(x,y,r,k){const h=r*mix(1.15,2.15,k),w=r*mix(1,.86,k);g.beginPath();g.moveTo(x-w*1.12,y);g.bezierCurveTo(x-w*1.05,y+h*mix(.75,.42,k),x-w*mix(.62,.16,k),y+h*mix(1,.72,k),x,y+h);g.bezierCurveTo(x+w*mix(.62,.16,k),y+h*mix(1,.72,k),x+w*1.05,y+h*mix(.75,.42,k),x+w*1.12,y);g.closePath();const q=g.createLinearGradient(x-w,y,x+w,y+h);q.addColorStop(0,'#c9f1ff');q.addColorStop(.5,'#58b9f0');q.addColorStop(1,'#1f6fc4');g.fillStyle=q;g.fill();g.lineWidth=Math.max(3,r*.07);g.strokeStyle=C.ink;g.stroke();g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.ellipse(x-w*.42,y+h*.27,w*.12,h*.15,.15,0,7);g.fill();return y+h}
function storm(x,y,s,c){g.fillStyle=c;g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.arc(-90,0,55,0,7);g.arc(-20,-35,80,0,7);g.arc(70,-10,62,0,7);g.arc(130,15,40,0,7);g.rect(-90,0,220,55);g.fill();g.restore()}
function sky3(dx){storm(330-dx,120,1.9,'#3a4674');storm(820+dx,130,1.9,'#3a4674');storm(120-dx,170,1.5,'#56638f');storm(560+dx,150,1.5,'#56638f');storm(960+dx,180,1.5,'#56638f')}
function rain(t,a,n=70,y1=1900){g.save();g.globalAlpha=a*.6;g.lineCap='round';g.strokeStyle='#bfe3ff';for(let i=0;i<n;i++){const v=1500+hs(i+5)*700,y=(hs(i+50)*2200+t*v)%(y1+200)-150,x=hs(i)*1180-40-y*.06;g.lineWidth=3+hs(i+9)*3;g.beginPath();g.moveTo(x,y);g.lineTo(x-4,y+50+hs(i)*35);g.stroke()}g.restore()}
// air molecule. split 0..1 throws an electron out along angle o
function mol(x,y,a,s,sp=0,o=0){g.save();g.translate(x,y);g.save();g.rotate(a);g.scale(s,s);const c=sp>0?['#ffb3a6','#f0735c']:['#eef6fb','#c4d9e8'];disc(-18,0,26,c[0],6);disc(18,0,26,c[1],6);g.restore();if(sp>0){txt('+',0,2,46*s,'#7d1408');const r=(40+sp*110)*s;halo(Math.cos(o)*r,Math.sin(o)*r,46*s,'255,225,80',.8);disc(Math.cos(o)*r,Math.sin(o)*r,15*s,C.yel,4)}g.restore()}
function rings(x,y,t,rate,r0,r1,c,w=9,a0=-.5,a1=7){for(let i=0;i<8;i++){const u=fr(t*rate+i/8);g.globalAlpha=(1-u)*.8;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,mix(r0,r1,u),a0,a1);g.stroke()}g.globalAlpha=1}
// pylon: base centre (x,y), scale s. insulator tips via ARM
const ARM=[[-250,-900],[250,-900],[-310,-690],[310,-690],[-250,-480],[250,-480]];
function pylon(x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);const L=(a,w=15)=>line(a,c,w);const hw=v=>v<-430?mix(44,62,(v+1050)/620):mix(62,165,(v+430)/430);
 L([[-165,0],[-62,-430],[-44,-1050],[0,-1130],[44,-1050],[62,-430],[165,0]],18);const ys=[0,-160,-300,-430,-540,-640,-740,-840,-940,-1050];for(let i=0;i<ys.length-1;i++){const a=hw(ys[i]),b=hw(ys[i+1]);L([[-a,ys[i]],[b,ys[i+1]]],9);L([[a,ys[i]],[-b,ys[i+1]]],9);L([[-b,ys[i+1]],[b,ys[i+1]]],9)}
 for(const[X,Y]of ARM){const d=Math.sign(X),b=hw(Y-70);L([[d*b,Y-70],[X,Y-70],[d*b,Y-130]],13);L([[X*.62,Y-70],[X*.62,Y-98]],8);L([[X,Y-70],[X,Y]],7);for(let j=0;j<4;j++){g.fillStyle='#9fd3e6';g.beginPath();g.ellipse(X,Y-52+j*14,15,5,0,0,7);g.fill()}}g.restore()}
const armP=(x,y,s,i)=>[x+ARM[i][0]*s,y+ARM[i][1]*s];
function span(a,b,sag,c,w){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(...a);g.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+sag*2,...b);g.stroke()}
const onS=(a,b,sag,u)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2+sag*2;return[(1-u)**2*a[0]+2*u*(1-u)*mx+u*u*b[0],(1-u)**2*a[1]+2*u*(1-u)*my+u*u*b[1]]};
function hills(c1,c2){g.fillStyle=c1;g.beginPath();g.moveTo(-10,1130);g.quadraticCurveTo(250,1010,560,1110);g.quadraticCurveTo(850,1190,1100,1060);g.lineTo(1100,1930);g.lineTo(-10,1930);g.fill();g.fillStyle=c2;g.beginPath();g.moveTo(-10,1230);g.quadraticCurveTo(400,1160,1100,1240);g.lineTo(1100,1930);g.lineTo(-10,1930);g.fill()}
// whole line: near pylon + far pylon; sp = spark strength
function grid(t,c,wc,sp){const A=[735,1235,.93],B=[130,1120,.3];pylon(...B,c);for(let i=0;i<6;i++){const a=armP(...A,i),b=armP(...B,i),e=[a[0]+560,a[1]-130];span(a,b,38,wc,5);span(a,e,35,wc,6);if(sp>0)for(let j=0;j<7;j++){const q=hs(i*9+j+Math.floor(t*9)*3);if(q>.45)continue;const u=.04+j/8.2+hs(i+j)*.06,p=onS(a,b,38,u);g.globalAlpha=sp;halo(p[0],p[1],44*(1-u*.55),'180,135,255',.95);disc(p[0],p[1],6*(1-u*.5),'#fff');g.globalAlpha=1}}pylon(...A,c)}
// wire seen end-on
function wireEnd(x,y,R,sg){disc(x,y,R,'#c9d5dc',10);for(let i=0;i<6;i++)disc(x+Math.cos(i*PI/3)*R*.64,y+Math.sin(i*PI/3)*R*.64,R*.3,i%2?'#eef4f7':'#dfe8ed',5);disc(x,y,R*.36,sg>0?C.red:sg<0?'#2f8dff':'#fff',6);if(sg)txt(sg>0?'+':'–',x,y+3,R*.62,'#fff')}
const S=[
// 0 rigid wire, glowing air
(t,d)=>{grad(0,1400,['#2b2a63','#a8567f','#ffb06a']);hills('#4a2f5f','#2f2148');g.save();g.globalAlpha=.55;pylon(880,1180,.5,'#3a2858');g.restore();const k=pr(t,2.15,.35),y=700;
 const sh=(1-k)*cl(t*4);for(const o of[-1,1]){g.save();g.globalAlpha=.25*sh;g.translate(0,o*(30+16*Math.sin(t*50)));cable(y,75);g.restore()}
 if(k>0){g.globalAlpha=k;const q=g.createLinearGradient(0,y-290,0,y+290);q.addColorStop(0,'rgba(150,110,255,0)');q.addColorStop(.5,'rgba(190,150,255,.95)');q.addColorStop(1,'rgba(150,110,255,0)');g.fillStyle=q;g.fillRect(0,y-290,W,580);g.globalAlpha=1}
 const pu=k*26*Math.sin(t*26);for(let i=0;i<16;i++){const u=i%2?1:-1,X=60+(i>>1)*138+hs(i)*40,Y=y+u*(165+hs(i+30)*95+pu);g.globalAlpha=.45+.55*k;mol(X,Y,i+t*.8,.8+.25*k);g.globalAlpha=1}
 cable(y+(1-k)*10*Math.sin(t*50),75);if(k>0)for(let i=0;i<5;i++)spark(110+i*215,y+(i%2?75:-75),i%2?PI/2:-PI/2,105,i,t,k,3);
 if(t<2.2)tag('WIRE SHAKING?',CX,300,70,C.ink,'#fff',back((t-.1)/.3));if(t>1.25&&t<2.2){const q=back((t-1.25)/.25);g.save();g.translate(CX,y);g.scale(q,q);line([[-120,-120],[120,120]],'#fff',66);line([[120,-120],[-120,120]],'#fff',66);line([[-120,-120],[120,120]],C.red,44);line([[120,-120],[-120,120]],C.red,44);g.restore()}if(t>2.2)tag("IT'S THE AIR",CX,300,86,C.yel,C.ink,back((t-2.2)/.3))},
// 1 field tears molecules
(t,d)=>{night();const x=CX,y=CY;halo(x,y,520,'150,110,255',.5*pr(t,1,1.2));for(let i=0;i<16;i++){const a=i*PI/8,k=back((t-.1-i*.02)/.5);if(k<=0)continue;for(let j=0;j<4;j++){const u=fr(t*.5+j/4),r=mix(150,620,u);g.globalAlpha=(1-u)*Math.min(1,u*8)*k;arrow(x+Math.cos(a)*r,y+Math.sin(a)*r,a,92*(1.15-u*.5),EL,20*(1.2-u*.6))}g.globalAlpha=1}
 for(let i=0;i<14;i++){const near=i<7,a=(near?i*PI*2/7+.2:i*PI*2/7+.64),r=near?275:440,T=1.9+i*.13,sp=near?cl((t-T)/1):0,j=near&&t>1.3&&t<T?9*Math.sin(t*70+i):0;const o=r+60*sp;mol(x+Math.cos(a)*o+j,y+Math.sin(a)*o,i+t*.5,near?1.15:.95,sp>0?Math.max(.01,sp):0,a+PI);if(sp>0&&sp<.35)spark(x+Math.cos(a)*r,y+Math.sin(a)*r,a,80,i,t,1-sp/.35,5)}
 wireEnd(x,y,125,1);if(t<1.9)tag('ELECTRIC FIELD',CX,265,70,EL,C.ink,back((t-.5)/.3));else tag('AIR TORN APART',CX,265,74,C.yel,C.ink,back((t-1.95)/.3))},
// 2 dry, then rain
(t,d)=>{const k=pr(t,1.15,.45);sky();g.save();g.globalAlpha=k;grad(0,1300,['#1a2145','#39477a','#5d6d9c']);g.restore();halo(190,360,260*(1-k),'255,225,120',.9);disc(190,360,82*(1-k),C.yel);if(k>0)sky3((1-k)*900);hills(k>.5?'#2e4a50':'#7fc07a',k>.5?'#213a3f':'#5fae5a');grid(t,k>.5?'#0e1730':'#40566b',k>.5?'#0e1730':'#40566b',pr(t,1.55,.4));
 if(k>0){rain(t,k)}
 if(t<1.2)tag('DRY = MOSTLY QUIET',CX,1290,58,'#fff',C.ink,back((t-.15)/.3));else tag('RAIN = NOISE',CX,1290,70,C.yel,C.ink,back((t-1.4)/.3))},
// 3 the drop close up
(t,d)=>{night();rain(t,.35,40);const k=pr(t,.35,1.3),y=470,R=150,r=150,wob=.03*Math.sin(t*16),kk=cl(k+wob*k),ty=y+R+r*mix(1.15,2.15,kk),f=pr(t,1.9,.6);
 if(f>0)halo(CX,ty,360*f,'150,110,255',.8);
 // field lines: start spread over cable + drop, slide toward the tip
 for(let i=0;i<13;i++){const u=i/6-1,x1=CX+u*620,sx=mix(CX+u*560,CX+u*58,f*(Math.abs(u)<.75?1:.0)),on=Math.abs(sx-CX)<r*.9,sy=on?mix(y+R+10,ty-Math.abs(sx-CX)*1.5,Math.max(f,.0)):y+R+6;const a=cl((t-.5)*2);if(a<=0)continue;g.globalAlpha=a*.95;g.strokeStyle=EL;g.lineWidth=7;g.setLineDash([30,20]);g.lineDashOffset=-t*170;g.beginPath();g.moveTo(sx,sy);g.bezierCurveTo(mix(sx,x1,.35),sy+120,x1,1020,x1,1310);g.stroke();g.setLineDash([]);g.globalAlpha=1}
 cable(y,R);drop(CX,y+R,r,kk);for(const[x,q]of[[130,62],[950,70]])drop(x,y+R,q,k*.6);
 if(t>3.6)spark(CX,ty,PI/2,290,2,t,Math.min(1,(t-3.6)*8),6);
 if(t<1.9)tag('ROUND DROP',CX,1180,62,'#fff',C.ink,k<.3?back((t-.1)/.3):0);if(k>.5&&t<2.15)tag('PULLED TO A POINT',CX,1210,64,'#fff',C.ink,back((t-1.05)/.3));if(t>2.15&&t<3.6)tag('FIELD CROWDS HERE',CX,1210,64,EL,C.ink,back((t-2.15)/.3));if(t>3.6)tag('SPARK!',CX,1280,92,C.yel,C.ink,back((t-3.65)/.25))},
// 4 thousands of sparks
(t,d)=>{night();rain(t,.5,60);const z=1-.3*ss(t/d);g.save();g.translate(CX,CY);g.rotate(-.16);g.scale(z*1.15,z*1.15);g.translate(-CX,-CY);for(const[y,R]of[[480,46],[740,46],[1000,46]]){cable(y,R,0,-500,W+500);for(let i=0;i<15;i++){const x=-420+i*136+hs(i+y)*50,s=.75+hs(i+y+3)*.4,ti=drop(x,y+R,27*s,.85),on=hs(i*5+y+Math.floor(t*8+i*.37)*11);if(on>.42)spark(x,ti,PI/2,88*s,i+y,t,1,3)}}g.restore();
 g.save();rr(150,1165,780,170,40);g.fillStyle='rgba(8,14,38,.85)';g.fill();for(let i=0;i<32;i++){const h=18+120*Math.pow(hs(i+Math.floor(t*16)*37),2.2);rr(182+i*22.5,1250-h/2,13,h,6);g.fillStyle=i%3?VI:'#fff';g.fill()}g.restore();tag('CRACKLE',CX,265,92,C.yel,C.ink,back((t-.9)/.3))},
// 5 flipping field, pulsing charged air
(t,d)=>{night();const x=CX,y=640,ph=t*PI*1.5,s=Math.sin(ph),m=Math.abs(s);rings(x,y,ph/PI/8,1,210,760,'#fff',10);halo(x,y,330+120*m,'165,120,255',.35+.5*m);
 for(let i=0;i<34;i++){const a=i*2.39996+t*.1,r=165+hs(i)*110+m*95;g.globalAlpha=.95;disc(x+Math.cos(a)*r,y+Math.sin(a)*r,21,s>=0?(i%2?'#ff8d78':'#ffb3a6'):(i%2?'#7fc4ff':'#b9e0ff'),5);txt(s>=0?'+':'–',x+Math.cos(a)*r,y+Math.sin(a)*r+2,30,s>=0?'#7d1408':'#0b3c7a')}g.globalAlpha=1;
 wireEnd(x,y,118,s>=0?1:-1);
 // voltage trace with a sound pulse at every peak
 const Y=1120,A=75;rr(90,Y-115,900,230,36);g.fillStyle='rgba(8,14,38,.82)';g.fill();g.save();rr(90,Y-115,900,230,36);g.clip();line([[90,Y],[990,Y]],'rgba(255,255,255,.3)',4);const q=[];for(let X=90;X<=CX+250;X+=6)q.push([X,Y-A*Math.sin(ph-(CX+250-X)/68)]);line(q,EL,11);for(let n=Math.floor(ph/PI-.5);n>ph/PI-5&&n>=0;n--){const X=CX+250-(ph-(n+.5)*PI)*68;if(X<100)continue;disc(X,Y-A*(n%2?-1:1),17,C.yel,5)}disc(CX+250,Y-A*s,20,'#fff',6);g.restore();
 if(t<3.1)tag('POWER FLIPS + / –',CX,265,66,EL,C.ink,back((t-.5)/.3));else{tag('50 Hz GRID = 100 PULSES',CX,215,54,C.yel,C.ink,back((t-3.1)/.3));tag('60 Hz GRID = 120 PULSES',CX,320,54,'#fff',C.ink,back((t-3.6)/.3))}tag('SLOW MOTION',CX,1290,44,C.ink,'#fff',back((t-.9)/.3))},
// 6 new vs old
(t,d)=>{night();rain(t,.55,70);const R=100,a=pr(t,.9,1.6),b=pr(t,3.6,.9);
 cable(490,R);for(let i=0;i<7;i++){const x=70+i*157+hs(i)*30,s=.85+hs(i+3)*.35,ti=drop(x,490+R,46*s*Math.max(.05,pr(t,.2+i*.08,.8)),a*.9);if(t>1.5&&hs(i+Math.floor(t*7+i*.3)*13)>.3)spark(x,ti,PI/2,105*s,i,t,1,4);}
 for(let i=0;i<9;i++){const u=fr(t*.0+hs(i)),s=pr(t,.2+i*.05,.5);g.save();g.beginPath();g.ellipse(90+i*118,490-R+45+hs(i+4)*95,23*s+.1,17*s+.1,0,0,7);g.fillStyle='rgba(120,205,250,.9)';g.fill();g.lineWidth=4;g.strokeStyle='#1f5f9c';g.stroke();disc(84+i*118,490-R+39+hs(i+4)*95,5*s,'#fff');g.restore()}
 cable(1000,R,1);const fw=mix(0,1,pr(t,.9,1.2)+.0);if(fw>0){g.save();g.globalAlpha=.42*fw;g.fillStyle='#4fb0ea';g.beginPath();g.moveTo(-20,1000-R);g.lineTo(W+20,1000-R);for(let X=W+20;X>=-20;X-=20)g.lineTo(X,1000+R+15+7*Math.sin(X/95+t*2.2));g.closePath();g.fill();g.globalAlpha=fw;const p=[];for(let X=-20;X<=W+20;X+=20)p.push([X,1000+R+15+7*Math.sin(X/95+t*2.2)]);line(p,'#c9f1ff',7);line([[-20,1000-R*.55],[W+20,1000-R*.55]],'rgba(255,255,255,.55)',9);g.restore()}
 if(t>2&&hs(Math.floor(t*5)*7)>.62)spark(690,1000+R+20,PI/2,58,3,t,1,2);
 tag('NEW WIRE',230,315,60,C.red,'#fff',back((t-.3)/.3));tag('OLD WIRE',230,850,60,C.grn,'#fff',back((t-.45)/.3));
 for(const[y,n,c,T]of[[315,7,C.red,1.6],[850,2,C.grn,2]])for(let i=0;i<7;i++){const h=24+i*12,o=i<n-(n>2&&hs(Math.floor(t*10))>.6?1:0);g.globalAlpha=cl((t-T+.8)*3);rr(640+i*50,y+48-h,36,h,8);g.fillStyle=o?c:'rgba(255,255,255,.22)';g.fill();g.globalAlpha=1}
 if(t>2.9&&t<4.45)tag('WATER BEADS',CX,1255,70,'#fff',C.ink,back((t-2.9)/.3));if(t>=4.45)tag('WATER SPREADS',CX,1255,70,EL,C.ink,back((t-4.45)/.3))},
// 7 payoff
(t,d)=>{grad(0,1300,['#141b3d','#35437a','#6a77a8']);g.save();const z=1+.05*t/d;g.translate(CX,900);g.scale(z,z);g.translate(-CX,-900);sky3(0);hills('#26414a','#1b3038');grid(t,'#0c142c','#0c142c',1);for(const i of[0,2]){const a=armP(735,1235,.93,i),b=armP(130,1120,.3,i),p=onS(a,b,38,.22);rings(p[0],p[1],t,.55,20,200,VI,7)}
 g.save();g.translate(250,1275);person(0,0,.72);g.strokeStyle='#fff';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(58,-155);g.lineTo(58,-400);g.stroke();g.fillStyle=C.red;g.beginPath();g.moveTo(-90,-370);g.quadraticCurveTo(-70,-500,58,-505);g.quadraticCurveTo(186,-500,206,-370);for(let i=0;i<4;i++)g.quadraticCurveTo(206-37-i*74,-398,206-74-i*74,-370);g.fill();g.lineWidth=6;g.strokeStyle=C.ink;g.stroke();g.restore();rain(t,.9,80);g.restore();
 tag('AIR, BREAKING',CX,330,86,C.yel,C.ink,back((t-.75)/.3))}];
