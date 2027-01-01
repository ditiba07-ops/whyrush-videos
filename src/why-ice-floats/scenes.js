SHOW={};
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const wave=(x,t,A=7)=>A*Math.sin(x*.016+t*3)+A*.5*Math.sin(x*.031-t*4.1);
// ice cube centred on x,y; hex = strength of the ring pattern inside
function ice(x,y,s,rot=0,hex=0){if(s<4)return;g.save();g.translate(x,y);g.rotate(rot);const h=s/2,r=s*.13;
 rr(-h,-h,s,s,r);const q=g.createLinearGradient(-h,-h,h,h);q.addColorStop(0,'#f6fdff');q.addColorStop(.5,'#c3ebfa');q.addColorStop(1,'#8ccdea');g.fillStyle=q;g.fill();
 g.save();g.clip();g.fillStyle='rgba(255,255,255,.38)';g.beginPath();g.moveTo(-h*.35,-h);g.lineTo(h*.15,-h);g.lineTo(-h,h*.15);g.lineTo(-h,-h*.35);g.fill();g.beginPath();g.moveTo(h*.9,-h);g.lineTo(h,-h);g.lineTo(h,-h*.75);g.lineTo(-h*.75,h);g.lineTo(-h,h);g.lineTo(-h,h*.9);g.fill();
 if(hex>0){g.globalAlpha=hex;g.strokeStyle='#2f86b5';g.lineWidth=s*.014;const a=s*.115;g.beginPath();for(let i=-6;i<7;i++)for(let j=-6;j<7;j++){const X=a*1.5*i,Y=a*Math.sqrt(3)*(j+(i&1)/2);for(let k=0;k<=6;k++){const A=k*PI/3;k?g.lineTo(X+a*Math.cos(A),Y+a*Math.sin(A)):g.moveTo(X+a*Math.cos(A),Y+a*Math.sin(A))}}g.stroke()}
 g.restore();const e=s*.13;rr(-h+e,-h+e,s-2*e,s-2*e,r*.7);g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=s*.022;g.stroke();
 rr(-h,-h,s,s,r);g.strokeStyle=C.ink;g.lineWidth=Math.max(5,s*.032);g.stroke();g.restore()}
// body of liquid with a wavy top between x0,x1
function liquid(x0,x1,y0,y1,t,c,A=7,top='#fff'){g.beginPath();g.moveTo(x0,y1);for(let x=x0;x<=x1;x+=10)g.lineTo(x,y0+wave(x,t,A));g.lineTo(x1,y0+wave(x1,t,A));g.lineTo(x1,y1);g.closePath();g.fillStyle=c;g.fill();g.beginPath();for(let x=x0;x<=x1;x+=10)x>x0?g.lineTo(x,y0+wave(x,t,A)):g.moveTo(x,y0+wave(x,t,A));g.strokeStyle=top;g.lineWidth=9;g.stroke()}
function glass(x0,x1,y0,y1){g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=22;g.lineCap='round';g.beginPath();g.moveTo(x0+42,y0+70);g.lineTo(x0+42,y1-90);g.stroke();g.strokeStyle=C.ink;g.lineWidth=16;g.lineJoin='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(x0,y1-46);g.quadraticCurveTo(x0,y1,x0+46,y1);g.lineTo(x1-46,y1);g.quadraticCurveTo(x1,y1,x1,y1-46);g.lineTo(x1,y0);g.stroke()}
function table(y,c,c2){g.fillStyle=c;g.fillRect(0,y,W,H);g.fillStyle=c2;g.fillRect(0,y,W,16)}
// ---- molecules
const AA=132,RB=640,M=[];
(()=>{const r=rnd(77),s3=Math.sqrt(3);for(let i=-8;i<9;i++)for(let j=-8;j<9;j++)for(const b of[0,1]){const x=AA*(s3*i+s3/2*j)+(b?0:0),y=AA*1.5*j+(b?AA:0);const Y=y-AA/2+AA*1.5*0,X=x+AA*s3/2;if(Math.hypot(X,Y)<RB)M.push({X,Y,b,a:b?PI/2:-PI/2,w:r()*6.3,f:1.2+r()*1.3,x:X/1.3+(r()-.5)*60,y:Y/1.3+(r()-.5)*60})}
 const L=RB/1.3;for(let n=0;n<260;n++){for(let i=0;i<M.length;i++)for(let j=i+1;j<M.length;j++){const p=M[i],q=M[j],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1,z=AA*.87;if(d<z){const k=(z-d)/d*.22;p.x-=dx*k;p.y-=dy*k;q.x+=dx*k;q.y+=dy*k}}for(const p of M){const d=Math.hypot(p.x,p.y);if(d>L){p.x*=L/d;p.y*=L/d}}}})();
// one water molecule; h = the two hydrogen angles, second one may point away from the viewer (face=1)
function mol(x,y,h1,h2,face,s=1){const R=36*s,r=21*s,d=47*s;const H1=(a,q)=>{g.beginPath();g.arc(x+d*q*Math.cos(a),y+d*q*Math.sin(a),r,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=6*s;g.strokeStyle=C.ink;g.stroke()};H1(h1,1);H1(h2,1-face*.3);
 const q=g.createRadialGradient(x-R*.35,y-R*.4,R*.1,x,y,R);q.addColorStop(0,'#ff8a73');q.addColorStop(1,C.red);g.beginPath();g.arc(x,y,R,0,7);g.fillStyle=q;g.fill();g.lineWidth=6*s;g.strokeStyle=C.ink;g.stroke()}
const LX=CX,LY=765,LR=425;
function lens(k,f,draw){if(k<=.02)return;g.save();g.translate(LX,LY);g.scale(k,k);g.beginPath();g.arc(0,0,LR,0,7);g.save();g.clip();const q=g.createRadialGradient(0,0,50,0,0,LR);q.addColorStop(0,f>.5?'#d9f4ff':'#5db8e6');q.addColorStop(1,f>.5?'#9fdcf3':'#2b86c4');g.fillStyle=q;g.fillRect(-LR,-LR,2*LR,2*LR);draw();g.restore();g.beginPath();g.arc(0,0,LR,0,7);g.strokeStyle=C.ink;g.lineWidth=34;g.stroke();g.strokeStyle='#fff';g.lineWidth=16;g.stroke();g.restore()}
// t = time for jiggle, f = frozen amount per molecule (function of radius)
function water(t,fz){const P=M.map(m=>{const k=fz(m),j=mix(1,.07,k);const a=t*m.f*2.1+m.w;return{m,k,x:mix(m.x,m.X,k)+j*(17*Math.sin(a*1.7)+13*Math.sin(a*2.9+m.w)),y:mix(m.y,m.Y,k)+j*(17*Math.cos(a*1.9+1)+13*Math.sin(a*2.3))}});
 g.save();g.lineCap='round';g.strokeStyle='#2f86b5';g.lineWidth=9;g.setLineDash([2,17]);for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const p=P[i],q=P[j],k=Math.min(p.k,q.k);if(k<.7)continue;if(Math.hypot(p.m.X-q.m.X,p.m.Y-q.m.Y)<AA*1.05){g.globalAlpha=(k-.7)/.3;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}}g.restore();
 for(const{m,k,x,y}of P){if(Math.hypot(x,y)>LR+70)continue;const spin=(1-k)*(m.w+Math.sin(t*m.f*2+m.w)*1.5+t*(m.b?1.1:-1.1)*m.f);
  // sublattice 1 gives both hydrogens to in-plane neighbours, sublattice 0 gives one and points one away from the viewer: one hydrogen per bond
  const u=m.b?PI/6:-PI/2,v=m.b?PI*5/6:-PI/2+1.82;mol(x,y,u+spin,v+spin,m.b?0:k)}}
// ring centres of the frozen lattice nearest the middle
const HC=(()=>{const o=[];for(const m of M){if(m.b)continue;const c=[m.X,m.Y-AA*0+AA];const n=M.filter(q=>Math.abs(Math.hypot(q.X-c[0],q.Y-c[1])-AA)<4).length;if(n==6)o.push(c)}for(const m of M){if(!m.b)continue;const c=[m.X,m.Y+AA];const n=M.filter(q=>Math.abs(Math.hypot(q.X-c[0],q.Y-c[1])-AA)<4).length;if(n==6)o.push(c)}return o.filter((c,i)=>o.findIndex(q=>Math.hypot(q[0]-c[0],q[1]-c[1])<5)==i).sort((a,b)=>Math.hypot(...a)-Math.hypot(...b))})();
// ---- lake
function fish(x,y,s,dir,c,t,worry){g.save();g.translate(x,y);g.scale(s*dir,s);const w=Math.sin(t*6+x*.01)*.35;g.strokeStyle=C.ink;g.lineWidth=7;g.lineJoin='round';g.fillStyle=c[1];g.save();g.translate(-62,0);g.rotate(w);g.beginPath();g.moveTo(8,0);g.lineTo(-52,-42);g.quadraticCurveTo(-34,0,-52,42);g.closePath();g.fill();g.stroke();g.restore();g.beginPath();g.moveTo(-25,-34);g.quadraticCurveTo(0,-76,38,-36);g.fill();g.stroke();g.beginPath();g.ellipse(0,0,78,42,0,0,7);g.fillStyle=c[0];g.fill();g.stroke();g.fillStyle=c[1];g.beginPath();g.moveTo(-8,8);g.quadraticCurveTo(-36,20+w*20,-30,32);g.quadraticCurveTo(0,30,8,12);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(42,-9,worry?16:13,0,7);g.fill();g.lineWidth=4;g.stroke();g.fillStyle=C.ink;g.beginPath();g.arc(worry?46:45,worry?-4:-8,6.5,0,7);g.fill();g.lineWidth=5;g.beginPath();worry?g.arc(62,21,9,PI*1.05,PI*1.8):g.arc(56,8,11,.3,1.7);g.stroke();g.restore()}
const FC=[['#ff9a3d','#f0642f'],['#ffd23f','#f0a52f'],['#ff7f7a','#d9453f'],['#8de0a8','#33a46b']];
function pine(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#5b4332';g.fillRect(-9,-40,18,45);for(let i=0;i<3;i++){g.fillStyle='#2f6b5b';g.beginPath();g.moveTo(-72+i*15,-30-i*52);g.lineTo(0,-130-i*52);g.lineTo(72-i*15,-30-i*52);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(-26+i*3,-94-i*52);g.lineTo(0,-130-i*52);g.lineTo(26-i*3,-94-i*52);g.lineTo(8,-102-i*52);g.lineTo(-6,-92-i*52);g.fill()}g.restore()}
function winter(t,y){sky('#8fb4d6','#e6f1f8');g.fillStyle='#b9cfe2';g.beginPath();g.moveTo(-10,y);g.lineTo(190,y-330);g.lineTo(390,y-90);g.lineTo(640,y-400);g.lineTo(1100,y-20);g.lineTo(1100,y+20);g.lineTo(-10,y+20);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(190,y-330);g.lineTo(122,y-215);g.lineTo(170,y-240);g.lineTo(205,y-205);g.lineTo(262,y-243);g.fill();g.beginPath();g.moveTo(640,y-400);g.lineTo(550,y-268);g.lineTo(610,y-295);g.lineTo(655,y-255);g.lineTo(700,y-300);g.lineTo(762,y-298);g.fill()}
function snow(t,y){g.fillStyle='#fff';for(let i=0;i<46;i++){const Y=((t*(130+i%5*30)+i*i*37)%(y+40))-20;g.beginPath();g.arc(((i*.618034)%1*1120+30*Math.sin(t+i)),Y,5+i%4*2,0,7);g.fill()}}
// lake cut open, surface at y; bed below
function lake(y,t,a='#3b9bd0',b='#123f6e'){const q=g.createLinearGradient(0,y,0,1500);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,y,W,H)}
function bed(y=1235){g.fillStyle='#6d5a48';g.beginPath();g.moveTo(-10,y-90);g.quadraticCurveTo(200,y+35,540,y+25);g.quadraticCurveTo(880,y+35,1090,y-100);g.lineTo(1090,1930);g.lineTo(-10,1930);g.fill();g.strokeStyle='#8a745d';g.lineWidth=14;g.beginPath();g.moveTo(-10,y-90);g.quadraticCurveTo(200,y+35,540,y+25);g.quadraticCurveTo(880,y+35,1090,y-100);g.stroke()}
function weed(x,y,h,t){g.strokeStyle='#3f9a6a';g.lineWidth=15;g.lineCap='round';for(const o of[-22,0,24]){g.beginPath();g.moveTo(x+o*.5,y);g.quadraticCurveTo(x+o+24*Math.sin(t*1.6+o),y-h*.55,x+o*1.4+30*Math.sin(t*1.6+o+1),y-h*(1-Math.abs(o)/90));g.stroke()}}
function sheet(y,th,x0=-20,x1=1100,bot=0){const q=g.createLinearGradient(0,y-th*.09,0,y+th);q.addColorStop(0,'#fbffff');q.addColorStop(1,'#a5dcf2');g.fillStyle=q;rr(x0,y-th*.09,x1-x0,th,Math.min(22,th/3));g.fill();g.strokeStyle=C.ink;g.lineWidth=8;g.stroke()}
const S=[
// 0 cube falls in the glass, plunges, pops back up
(t,d)=>{sky();cloud(160-t*25,330,.9);cloud(930-t*30,520,1.1);table(1215,'#c98a52','#dca066');const ws=690,x0=215,x1=865,s=270,rest=ws+.41*s;
 const ti=.42;let y,rot,A=6;if(t<ti){const u=t/ti;y=mix(330,ws-60,u*u);rot=-.35+.2*u}else{const u=t-ti;y=rest+245*Math.exp(-2.5*u)*Math.sin(5.6*u)-(rest-ws+60)*Math.exp(-14*u);rot=.07-.22*Math.exp(-2.2*u)*Math.cos(5*u);A=6+17*Math.exp(-2*u)}
 tag('SHOULD SINK?',CX,300,76,C.red,'#fff',back((t-.35)/.3));g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x0,430,x1-x0,780);ice(CX,y,s,rot);liquid(x0+8,x1-8,ws,1207,t,'rgba(58,160,220,.55)',A);
 if(t>ti){const u=t-ti;g.fillStyle='#eaf9ff';for(let i=0;i<14;i++){const a=-PI/2+(i-6.5)*.16,v=560+i*53%260;const X=CX+Math.cos(a)*v*u*1.1+(i<7?-110:110),Y=ws+Math.sin(a)*v*u+1250*u*u;if(Y<ws&&X>x0+20&&X<x1-20){g.beginPath();g.arc(X,Y,8+i%3*5,0,7);g.fill()}}for(let i=0;i<12;i++){const Y=ws+330-((u*260+i*61)%330),f=Math.exp(-1.2*u);g.globalAlpha=f;g.beginPath();g.arc(CX+(i*73%300)-150,Y,6+i%3*4,0,7);g.fill()}g.globalAlpha=1}
 glass(x0,x1,430,1215);},
// 1 wax sinks in melted wax
(t,d)=>{sky('#6b3f2a','#d99a5b');table(1190,'#4a2c1e','#6a412c');const x0=200,x1=880,ws=560;g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x0,410,x1-x0,775);
 tag('MELTED WAX',CX,300,66,C.yel,C.ink,back((t-.1)/.3));const L=[[350,1096,.25,.1,145],[555,1092,.75,-.16,155],[745,1100,1.2,.22,140],[455,958,1.65,-.3,135]];
 for(const[x,yf,dl,r,s]of L){const u=t-dl;if(u<0)continue;const y=u<.3?mix(200,ws,(u/.3)**2):Math.min(yf,ws+(u-.3)*400),k=cl((y-ws)/(yf-ws));g.save();g.translate(x+(1-k)*14*Math.sin(u*5),y);g.rotate(mix(r+.9,r,ss(k)));rr(-s/2,-s/2,s,s,s*.2);const q=g.createLinearGradient(-s/2,-s/2,s/2,s/2);q.addColorStop(0,'#fffbe9');q.addColorStop(1,'#e9cf94');g.fillStyle=q;g.fill();g.strokeStyle=C.ink;g.lineWidth=9;g.stroke();g.restore()}
 liquid(x0+8,x1-8,ws,1182,t,'rgba(255,186,58,.5)',5+6*cl(1-Math.abs(t-1.1)),'#ffe9ae');glass(x0,x1,410,1190);
 if(t>1.75){arrow(960,690+10*Math.sin(t*9),PI/2,300,C.red,44);}if(t>1.9)tag('SOLID WAX SINKS',CX,1275,62,C.red,'#fff',back((t-1.9)/.3))},
// 2 liquid molecules
(t,d)=>{sky('#0f2f5c','#3f8fc4');for(let i=0;i<9;i++){g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc((i*271+60)%1080,1500-((t*70+i*190)%1500),16+i%3*12,0,7);g.fill()}
 const dr=1-pr(t,.55,.5);if(dr>0){g.save();g.globalAlpha=dr;g.translate(CX,765);const s=230*back((t+.15)/.3)*(1+.8*(1-dr));g.beginPath();g.moveTo(0,-s*1.35);g.bezierCurveTo(s*.55,-s*.55,s*.85,-s*.1,s*.85,s*.3);g.arc(0,s*.3,s*.85,0,PI);g.bezierCurveTo(-s*.85,-s*.1,-s*.55,-s*.55,0,-s*1.35);const q=g.createLinearGradient(-s,-s,s,s);q.addColorStop(0,'#bfeaff');q.addColorStop(1,'#2b9be0');g.fillStyle=q;g.fill();g.strokeStyle='#fff';g.lineWidth=14;g.stroke();g.restore()}
 lens(t<.55?0:back((t-.55)/.45),0,()=>water(t,()=>0));if(t>1.7)tag('LIQUID WATER',CX,252,66,C.ink,'#fff',back((t-1.7)/.3))},
// 3 freezing into rings
(t,d)=>{sky('#0f2f5c','#3f8fc4');g.save();g.globalAlpha=pr(t,.2,.9);sky('#5aa9d6','#dff4fc');g.restore();
 const f=m=>ss((t-.25-Math.hypot(m.X,m.Y)/LR*.75)/.6),T=4.24+t;lens(1,0,()=>{g.fillStyle=`rgba(217,244,255,${.85*pr(t,.2,1)})`;g.fillRect(-LR,-LR,2*LR,2*LR);water(T,f);
  if(t>2.45)HC.forEach((c,i)=>{const k=back((t-2.45-i*.07)/.3)*(1+.06*Math.sin(t*8));if(k<=.03||Math.hypot(...c)>330)return;g.beginPath();g.arc(c[0],c[1],60*k,0,7);g.fillStyle='rgba(255,210,63,.95)';g.fill()})});
 tag('ICE',CX,252,70,C.ink,'#fff',back((t-.35)/.3));if(t>1.55&&t<2.45){const c=HC[0],k=pr(t,1.55,.5);g.save();g.translate(LX+c[0],LY+c[1]);g.strokeStyle=C.yel;g.lineWidth=20;g.lineCap='round';g.lineJoin='round';g.beginPath();const n=6*k;for(let i=0;i<=n+.999;i++){const u=Math.min(i,n),a=-PI/2+Math.floor(u)*PI/3,b=a+PI/3,z=u%1;const X=AA*mix(Math.cos(a),Math.cos(b),z),Y=AA*mix(Math.sin(a),Math.sin(b),z);i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke();g.restore()}
 if(t>2.6)tag('EMPTY GAPS',CX,1275,66,C.yel,C.ink,back((t-2.6)/.3))},
// 4 nine percent, then float
(t,d)=>{sky('#9fd6ee','#e9f8fd');const sw=pr(t,2.1,.45);
 if(sw<1){g.save();g.translate(0,-0*sw);const k=pr(t,.55,.95),x0=330,x1=750,yb=1160,h=600,top=yb-h*(1+.09*k);table(1168,'#7fb4cf','#9ccbe2');g.fillStyle='rgba(255,255,255,.4)';g.fillRect(x0,400,x1-x0,760);
  liquid(x0+8,x1-8,top,yb,t*(1-k),`rgba(58,160,220,${.75*(1-k)})`,5*(1-k),'#fff');g.save();g.globalAlpha=k;g.fillStyle='#c3ebfa';g.fillRect(x0+8,top,x1-x0-16,yb-top);g.beginPath();g.rect(x0+8,top,x1-x0-16,yb-top);g.clip();g.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<4;i++){g.beginPath();g.moveTo(x0-100,top+120+i*210);g.lineTo(x1+50,top-160+i*210);g.lineTo(x1+50,top-100+i*210);g.lineTo(x0-100,top+180+i*210);g.fill()}g.fillStyle='rgba(23,166,115,.55)';g.fillRect(x0+8,top,x1-x0-16,yb-h-top);g.restore();
  glass(x0,x1,400,1168);g.strokeStyle=C.red;g.lineWidth=10;g.setLineDash([26,18]);g.beginPath();g.moveTo(230,yb-h);g.lineTo(850,yb-h);g.stroke();g.setLineDash([]);txt('WATER',205,yb-h+6,0,C.red);
  tag(k<.5?'WATER':'ICE',CX,300,66,C.ink,'#fff',1);if(t>1.15)tag('+9%',905,yb-h-45,70,C.grn,'#fff',back((t-1.15)/.3));g.restore()}
 if(sw>0){const ws=mix(2000,700,sw);g.save();g.globalAlpha=sw;sky('#7cc6e8','#cdeaf3');g.restore();const u=t-2.1,s=330;const y=ws+.41*s+(u<.35?mix(700,-60,ss(u/.35)):-60*Math.exp(-3*(u-.35))*Math.cos(8*(u-.35)));ice(CX,y,s,.05+.05*Math.sin(t*3),.55);liquid(-10,1090,ws,1930,t,'rgba(35,130,200,.55)',11);if(t>2.55)tag('IT FLOATS',CX,350,80,C.grn,'#fff',back((t-2.55)/.3))}},
// 5 ice spreads over a lake
(t,d)=>{const y=720;winter(t,y);lake(y,t);const k=pr(t,.15,1.5);bed();weed(190,1200,190,t);weed(880,1205,160,t+2);
 fish(330+t*45,1010,.95,1,FC[0],t);fish(760-t*40,1110,.85,-1,FC[1],t+1);fish(610+t*25,900,.7,1,FC[2],t+2);
 liquid(-10,1090,y,y+20,t,'rgba(59,155,208,.0)',5*(1-k));const w=560*k;if(w>12){const th=mix(30,92,pr(t,.6,1.8));sheet(y,th,-30,-30+w+12);sheet(y,th,1110-w-12,1110)}
 if(k>=1)sheet(y,mix(30,92,pr(t,.6,1.8)));for(const[x,s]of[[75,1],[985,1.15],[190,.72]])pine(x,y-4,s);snow(t,y-10);
 if(t>1.5)tag('FLOATING ICE',CX,y+38,50,C.ink,'#fff',back((t-1.5)/.3));tag('FREEZING AIR',CX,290,62,'#fff',C.ink,back((t-.5)/.3))},
// 6 the lid
(t,d)=>{const y=470;winter(t,y);snow(t,y-10);lake(y,t,'#4aa9db','#12406f');for(let i=0;i<4;i++){const x=150+i*260;g.save();g.globalAlpha=.13;g.fillStyle='#fff';g.beginPath();g.moveTo(x,y+120);g.lineTo(x+70,y+120);g.lineTo(x+150+20*Math.sin(t+i),1230);g.lineTo(x-60,1230);g.fill();g.restore()}
 bed();weed(150,1190,230,t);weed(935,1180,200,t+2);weed(560,1255,120,t+4);sheet(y,130);
 for(let i=0;i<4;i++){const x=170+i*247,b=Math.abs(Math.sin(t*5+i*.6));arrow(x,y-175-18*b,PI/2,140,'#5b8fd0',34)}
 tag('ICE LID',CX,y+54,54,C.ink,'#fff',back((t-.15)/.3));
 fish(210+t*80,925,1.1,1,FC[0],t);fish(880-t*75,1065,1.05,-1,FC[1],t+1);fish(560+t*50,1160,.8,1,FC[2],t+2);fish(760-t*55,830,.75,-1,FC[3],t+3);
 if(t>.95)tag('0°C',160,y+185,54,'#fff','#2b7fc0',back((t-.95)/.3));if(t>1.3)tag('ABOUT 4°C',CX,1290,64,C.yel,C.ink,back((t-1.3)/.3))},
// 7 if ice sank
(t,d)=>{const y=470;sky('#4b4470','#b9a9cf');snow(t,y-10);lake(y,t,'#6b8fd0','#2b2f66');bed(1290);const k=ss(t/2.1),lvl=mix(1290,735,k);
 // packed ice from the bottom
 const r=rnd(5);for(let j=0;j<8;j++)for(let i=0;i<8;i++){const s=118+r()*34,x=i*150+(j&1)*70-20+r()*24,yy=1285-j*82,ro=(r()-.5)*.9,ta=(j+r()*.8)*.25-.25,u=(t-ta)/.75;if(u<=0)continue;if(yy<760)continue;const Y=u<1?mix(y+20,yy,u*u*.4+u*.6):yy;ice(x,Y,s,ro+(1-cl(u))*.8)}
 const top=Math.max(640,lvl-120);const F4=[[250,0],[455,1],[660,2],[850,3]];F4.forEach(([x,i])=>{const Y0=930+(i%2)*120,Y1=585+(i%2)*62;fish(x+22*Math.sin(t*4+i),mix(Y0,Y1,ss(t/1.5))+8*Math.sin(t*7+i),.82,i%2?-1:1,FC[i],t*1.8+i,1)});
 liquid(-10,1090,y,y+30,t,'rgba(0,0,0,0)',9);tag('IF ICE SANK',CX,300,76,C.red,'#fff',back((t-.1)/.3));if(t>1.3){for(const x of[110,970])arrow(x,1230-10*Math.sin(t*9),-PI/2,330,C.red,48)}},
// 8 payoff
(t,d)=>{sky('#ff9f6b','#ffe0a8');g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.arc(CX,560,330,0,7);g.fill();const ws=650,s=mix(430,500,ss(t/d)),y=ws+.41*s+9*Math.sin(t*3.2);const hx=pr(t,.7,.6);lake(ws,t,'#56bfe0','#1d6fa8');ice(CX,y,s,.05*Math.sin(t*2.2),hx);
 liquid(-10,1090,ws,1930,t,'rgba(30,135,200,.36)',12);for(let i=0;i<10;i++){g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc((i*307+80)%1080,1400-((t*90+i*77)%680),7+i%3*5,0,7);g.fill()}
 if(t>1.45)tag('FULL OF TINY GAPS',CX,1245,66,C.yel,C.ink,back((t-1.45)/.3))}];
