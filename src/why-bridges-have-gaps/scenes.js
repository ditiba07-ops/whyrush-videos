SHOW={'one kilometer':'1 km','Fifty degrees':'50\u00b0C','sixty centimeters':'60 cm','two meters':'2 meters'};
const fr=x=>x-Math.floor(x),hs=i=>fr(Math.sin(i*127.1+3.7)*43758.5453);
const COLD='#2f8dff',HOT='#f0432f';
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),lerpC=(a,b,k)=>{const A=hex(a),B=hex(b);k=cl(k);return'#'+A.map((v,i)=>Math.round(mix(v,B[i],k)).toString(16).padStart(2,'0')).join('')};
const osc=(t,p)=>.5-.5*Math.cos(t/p*2*PI);
function line(p,c,w){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()}
function poly(p,c,w=0,s=C.ink){g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle=c;g.fill();if(w){g.lineWidth=w;g.lineJoin='round';g.strokeStyle=s;g.stroke()}}
function box(x,y,w,h,c,lw=7,r=0){if(w<=0||h<=0)return;rr(x,y,w,h,r);g.fillStyle=c;g.fill();if(lw){g.lineWidth=lw;g.strokeStyle=C.ink;g.stroke()}}
function disc(x,y,r,c,ln=0,lc=C.ink){if(r<1)return;g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill();if(ln){g.lineWidth=ln;g.strokeStyle=lc;g.stroke()}}
function sun(x,y,r,t,a=1){if(r<1||a<=0)return;g.save();g.globalAlpha=a;for(let i=0;i<12;i++){const q=i*PI/6+t*.5;line([[x+Math.cos(q)*r*1.3,y+Math.sin(q)*r*1.3],[x+Math.cos(q)*r*(1.6+.1*Math.sin(t*5+i)),y+Math.sin(q)*r*(1.6+.1*Math.sin(t*5+i))]],C.yel,r*.17)}disc(x,y,r,C.yel);g.restore()}
function snow(t,a,x0,y0,w,h,n=45){if(a<=0)return;g.save();g.globalAlpha=a;g.beginPath();g.rect(x0,y0,w,h);g.clip();for(let i=0;i<n;i++)disc(x0+fr(hs(i)+.03*Math.sin(t*1.5+i))*w,y0+fr(hs(i+70)+t*(.13+.12*hs(i+9)))*h,5+hs(i+3)*7,'#fff');g.restore()}
// thermometer, k 0 cold .. 1 hot
function thermo(x,y,h,k){const c=lerpC(COLD,HOT,k);box(x-27,y,54,h,'#fff',9,27);disc(x,y+h+22,52,c,9);g.fillStyle=c;const L=mix(.16,.9,k)*(h-20);rr(x-14,y+h-L,28,L+20,14);g.fill();for(let i=1;i<6;i++)line([[x+36,y+h*i/6],[x+54,y+h*i/6]],C.ink,6)}
// side view girder with road on top. y = road surface
function girder(x0,x1,y,h,k=0,pos=x0){const c=lerpC('#7f9db3','#f2775a',k);box(x0,y,x1-x0,h*.24,'#3d4854',7);box(x0,y+h*.24,x1-x0,h*.76,c,7);g.save();g.beginPath();g.rect(x0,y+h*.24,x1-x0,h*.76);g.clip();g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x0,y+h*.3,x1-x0,h*.1);g.fillStyle='rgba(16,36,59,.28)';g.fillRect(x0,y+h*.86,x1-x0,h*.14);for(let x=pos+((x0-pos)%150)-150;x<x1+150;x+=150)line([[x,y+h*.26],[x,y+h*.98]],'rgba(16,36,59,.5)',6);g.restore();line([[x0+14,y+9],[x1-14,y+9]],'rgba(255,255,255,.35)',5)}
function car(x,y,s,c,ph=0){g.save();g.translate(x,y);g.scale(s,s);poly([[-85,-78],[-52,-138],[38,-138],[82,-78]],'#cfeaf6',9);line([[-5,-136],[-5,-80]],C.ink,8);box(-142,-82,284,58,c,9,22);box(118,-70,26,16,C.yel,0,6);for(const X of[-82,82]){disc(X,-24,33,'#26313c',8);disc(X,-24,14,'#dfe5e6');for(let i=0;i<3;i++){const a=ph+i*2.094;disc(X+Math.cos(a)*9,-24+Math.sin(a)*9,3.5,C.ink)}}g.restore()}
// dimension bar
function dim(x0,x1,y,c,w=12){if(x1-x0<8)return;const a=34;if(x1-x0>=86){line([[x0,y],[x1,y]],c,w);line([[x0+a,y-a*.8],[x0,y],[x0+a,y+a*.8]],c,w);line([[x1-a,y-a*.8],[x1,y],[x1-a,y+a*.8]],c,w)}else line([[x0,y],[x1,y]],c,w);line([[x0,y-42],[x0,y+42]],c,w*.7);line([[x1,y-42],[x1,y+42]],c,w*.7)}
function rock(x0,x1,y,c='#8b7a68'){box(x0,y,x1-x0,1400,c,8);g.save();g.beginPath();g.rect(x0,y,x1-x0,1400);g.clip();for(let j=0;j<11;j++){line([[x0,y+j*92],[x1,y+j*92]],'rgba(16,36,59,.22)',6);for(let i=0;i<9;i++)line([[x0+i*130+(j%2)*65,y+j*92],[x0+i*130+(j%2)*65,y+j*92+92]],'rgba(16,36,59,.22)',6)}g.restore()}
// small arch bridge panel for the hook
function panel(y0,h,hot,x1,t){g.save();g.beginPath();g.rect(0,y0,W,h);g.clip();const q=g.createLinearGradient(0,y0,0,y0+h);q.addColorStop(0,hot?'#ffb347':'#7f9fc4');q.addColorStop(1,hot?'#ffe7a8':'#dfeaf5');g.fillStyle=q;g.fillRect(0,y0,W,h);const Y=y0+h*.56,c=hot?'#e2553d':'#5b7fa3';if(hot)sun(150,y0+125,62,t);else cloud(190,y0+130,.85,.9);
 g.fillStyle=hot?'#79b35d':'#f4f9fd';g.beginPath();g.moveTo(-10,y0+h-130);g.quadraticCurveTo(300,y0+h-210,560,y0+h-120);g.quadraticCurveTo(820,y0+h-40,1100,y0+h-150);g.lineTo(1100,y0+h+900);g.lineTo(-10,y0+h+900);g.fill();
 for(const u of[.2,.5,.8]){const x=mix(40,830,u);box(x-26,Y+40,52,h*.34,hot?'#b9a58d':'#a9b6c4',7)}
 const n=8,w=(x1-40)/n;for(let i=0;i<n;i++){const a=40+i*w,b=a+w;line([[a,Y],[(a+b)/2,Y-105],[b,Y]],c,15);if(i<n-1)line([[(a+b)/2,Y-105],[(a+b)/2+w,Y-105]],c,15)}box(40,Y-6,x1-40,46,'#3d4854',7);if(!hot){g.fillStyle='#fff';rr(44,Y-16,x1-48,16,8);g.fill()}
 if(!hot)snow(t,.95,0,y0,W,h,40);g.restore()}
// road slab end, from above, with interlocking fingers. gap g0 = how far apart
function fingers(yc,gap,k){const n=10,w=920/n,L=190,top=yc-gap/2,bot=yc+gap/2,c=lerpC('#b9cad6','#f3a48f',k);
 g.fillStyle='#18222c';g.fillRect(80,yc-330,920,660);
 const plate=(s)=>{const y=s<0?top:bot;for(let i=0;i<n;i++){if((i%2===0)!==(s<0))continue;const x=80+i*w+5,ww=w-10;poly(s<0?[[x,y-L*.5-2],[x+ww,y-L*.5-2],[x+ww-9,y+L*.5],[x+9,y+L*.5]]:[[x,y+L*.5+2],[x+ww,y+L*.5+2],[x+ww-9,y-L*.5],[x+9,y-L*.5]],c,6);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x+16,y-L*.5+18,10,L-36)}
  const Y=s<0?y-L*.5-110:y+L*.5;box(80,Y,920,110,c,7);for(let i=0;i<n;i++)disc(80+i*w+w/2,Y+55,15,'#7f95a5',5)};plate(-1);plate(1);return[top-L*.5-110,bot+L*.5+110]}
const S=[
// 0 winter above, summer below
(t,d)=>{const B=800,k=pr(t,.55,.75);panel(0,B,0,830,t);panel(B,1200,1,830,t);
 // redraw the summer deck with growth
 panel(B,760,1,mix(830,975,k),t);g.fillStyle='#79b35d';g.fillRect(0,B+740,W,1000);line([[0,B],[W,B]],'#fff',14);
 g.setLineDash([26,22]);line([[830,240],[830,1390]],C.ink,8);g.setLineDash([]);
 tag('WINTER',CX,185,82,COLD,'#fff',1);tag('SUMMER',CX,B+110,82,HOT,'#fff',1);
 if(k>.05){g.save();g.globalAlpha=.9;g.fillStyle=C.yel;g.fillRect(834,B+424,mix(0,138,k),38);g.restore();dim(830,mix(830,975,k),B+545,C.ink,13)}
 if(t>1.25)tag('LONGER',880,B+290,62,C.yel,C.ink,back((t-1.25)/.3));tag('NOT TO SCALE',CX,1330,36,'rgba(16,36,59,.75)','#fff',back((t-.3)/.3))},
// 1 atoms jiggling
(t,d)=>{const k=pr(t,.35,1.7);g.fillStyle=lerpC('#b9d8ee','#ffd49a',k);g.fillRect(0,0,W,H);glow(CX+50,CY,720,.38*k);thermo(120,500,470,k);
 const nx=6,ny=6,s=mix(110,127,k),x=(i)=>600+(i-(nx-1)/2)*s,y=j=>CY+(j-(ny-1)/2)*s,am=mix(3,15,k),P=[];
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)P.push([x(i)+am*Math.sin(t*31+i*5.1+j*2.3),y(j)+am*Math.cos(t*35+i*2.7+j*4.9)]);
 const h=2.5*110+62;g.setLineDash([24,20]);g.lineWidth=8;g.strokeStyle=C.ink;rr(600-h,CY-h,2*h,2*h,30);g.stroke();g.setLineDash([]);
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const p=P[j*nx+i];if(i<nx-1)line([p,P[j*nx+i+1]],'rgba(16,36,59,.45)',9);if(j<ny-1)line([p,P[(j+1)*nx+i]],'rgba(16,36,59,.45)',9)}
 const c=lerpC('#6fa4cc','#ef5b3e',k);for(const p of P){disc(p[0],p[1],38,c,8);disc(p[0]-12,p[1]-13,9,'rgba(255,255,255,.8)')}
 if(t<1.3)tag('COLD STEEL',CX,260,76,COLD,'#fff',back((t-.1)/.3));else tag('HOT = ATOMS SPREAD',CX,260,70,HOT,'#fff',back((t-1.3)/.3));if(t>2.1)tag('BIGGER',600,1240,64,C.yel,C.ink,back((t-2.1)/.3))},
// 2 one km, then a close look at the end
(t,d)=>{const k=pr(t,2.0,1.7),T=Math.round(mix(-10,40,k));g.fillStyle=lerpC('#bcd6ea','#ffdb9e',k);g.fillRect(0,0,W,H);
 // whole bridge strip
 g.save();rr(50,190,980,330,40);g.clip();sky('#8ecbe8','#dff2f8');g.fillStyle='#4f9fc4';g.fillRect(0,440,W,200);for(let i=0;i<13;i++)box(95+i*74-9,352,18,150,'#a9b6c4',4);box(70,322,940,32,'#5b7fa3',6);const cx=mix(60,1010,fr(t*.22+.1));car(cx,324,.2,C.red,t*20);g.restore();g.lineWidth=9;g.strokeStyle=C.ink;rr(50,190,980,330,40);g.stroke();
 if(t>.25){const q=pr(t,.25,.7);dim(CX-470*q,CX+470*q,236,C.ink,11)}tag('1 KM',CX,240,54,C.yel,C.ink,back((t-.6)/.3));
 // lens
 const z=back((t-.8)/.4);if(z>0){g.save();g.translate(1000,345);g.scale(z,z);g.translate(-1000,-345);g.strokeStyle=C.ink;g.lineWidth=8;g.beginPath();g.moveTo(985,360);g.lineTo(60,610);g.moveTo(1022,360);g.lineTo(1030,610);g.stroke();
 g.save();rr(50,600,980,640,44);g.clip();g.fillStyle=lerpC('#dcebf6','#fff0cc',k);g.fillRect(0,0,W,H);const X0=300,cm=9.4,e=X0+60*cm*k;girder(-700+60*cm*k,e,800,190,k,-700+60*cm*k);g.setLineDash([22,18]);line([[X0,700],[X0,1060]],C.ink,7);g.setLineDash([]);if(k>0){g.globalAlpha=.3;g.fillStyle=C.yel;g.fillRect(X0,800,e-X0,190);g.globalAlpha=1}
 box(X0-40,1050,60*cm+110,130,C.yel,8,12);for(let i=0;i<=60;i+=5){const x=X0+i*cm;line([[x,1052],[x,1052+(i%10?28:48)]],C.ink,6);if(i%10===0)txt(String(i),x,1136,40,C.ink)}
 poly([[e,1040],[e-22,1004],[e+22,1004]],C.red,5);g.restore();g.lineWidth=11;g.strokeStyle=C.ink;rr(50,600,980,640,44);g.stroke();tag((T>0?'+':T<0?'\u2212':'')+Math.abs(T)+'\u00b0C',240,690,56,lerpC(COLD,HOT,k),'#fff');if(t>1.9)tag('+'+Math.round(60*k)+' CM',800,690,68,C.ink,'#fff',back((t-1.9)/.3)*(1+.12*Math.sin(cl((t-3.7)/.35)*PI)));g.restore()}},
// 3 locked, buckles
(t,d)=>{const k=pr(t,.25,1.5),b=ss((t-1.15)/.55),sh=(t>.5&&t<1.3?7*Math.sin(t*90):0)+(t>1.3&&t<1.7?16*Math.sin(t*80)*(1.7-t)/.4:0);g.fillStyle=lerpC('#cfe3ef','#ffb98a',k);g.fillRect(0,0,W,H);sun(140,250,70,t,k);g.translate(sh,0);glow(CX,760,620,.45*k);
 const x0=190,x1=890,Y=800,A=-210*b,f=x=>Y+A*Math.pow(Math.sin((x-x0)/(x1-x0)*PI),2),n=70,T=[],M=[],B=[];for(let i=0;i<=n;i++){const x=mix(x0,x1,i/n);T.push([x,f(x)]);M.push([x,f(x)+36]);B.push([x,f(x)+150])}
 poly([...M,...[...B].reverse()],lerpC('#7f9db3','#ee5638',k),8);poly([...T,...[...M].reverse()],'#3d4854',8);for(let i=5;i<n;i+=6)line([[M[i][0],M[i][1]+4],[B[i][0],B[i][1]-4]],'rgba(16,36,59,.45)',7);
 if(b>.45){const o=cl((b-.45)*2.2);for(const[u,s]of[[.5,1],[.3,-1],[.7,1]]){const x=mix(x0,x1,u),y=f(x),p=[[x-16*o,y-3],[x+16*o,y-3],[x+10*s,y+36],[x+20*s*o+6,y+62],[x+2,y+118*o],[x-8+10*s*o,y+58],[x-12+8*s,y+36]];poly(p,C.ink)}for(let i=0;i<14;i++){const a=-PI/2+(hs(i)-.5)*2.4,v=(260+hs(i+5)*420),q=Math.max(0,t-1.42),x=CX+Math.cos(a)*v*q+(hs(i+8)-.5)*330,y=Y-190+Math.sin(a)*v*q+900*q*q;g.save();g.translate(x,y);g.rotate(q*9+i);g.fillStyle='#3d4854';g.fillRect(-11,-9,22+hs(i)*12,18);g.restore()}}
 rock(-40,x0,Y-90);rock(x1,W+40,Y-90);for(const[x,s]of[[x0,-1],[x1,1]]){const X=x+s*70;box(X-44,Y+45,88,74,C.yel,8,12);g.strokeStyle=C.ink;g.lineWidth=15;g.beginPath();g.arc(X,Y+45,27,PI,0);g.stroke();disc(X,Y+78,11,C.ink)}
 const pu=10*Math.sin(t*16);if(b<.2&&t>.45){arrow(560+pu,Y+235,0,270,C.red,42);arrow(520-pu,Y+235,PI,270,C.red,42)}
 if(t<1.35)tag('BOTH ENDS LOCKED',CX,500,68,C.ink,'#fff',back((t-.1)/.3));else tag('CRACK!',CX,420,110,C.red,'#fff',back((t-1.4)/.25))},
// 4 gap + bearing
(t,d)=>{const k=t<1.35?0:osc(t-1.35,2.1);g.fillStyle=lerpC('#bcd6ea','#ffdb9e',k);g.fillRect(0,0,W,H);sun(190,330,74,t,k);snow(t,1-k*1.3,0,200,W,1000,45);
 const Y=690,gapOpen=pr(t,.1,.5),e=mix(mix(700,560,gapOpen),660,k);rock(700,W+40,Y+44,'#9aa4ad');rock(330,700,Y+290,'#9aa4ad');box(700,Y,500,44,'#3d4854',8);
 // bearing
 box(440,Y+256,180,36,'#55636f',7,6);const bx=e-120;box(bx-60,Y+218,120,38,C.yel,7,8);girder(-900+e,e,Y,218,k,e);
 car(150+40*Math.sin(t*.8)+ (e-600)*1,Y,.95,C.red,t*2);
 if(t<1.35&&t>.55){g.globalAlpha=.8;g.fillStyle=C.yel;g.fillRect(e+4,Y-150,700-e-8,150);g.globalAlpha=1}
 dim(e,700,Y-175,C.ink,12);tag('GAP',(e+700)/2,Y-300,78,C.yel,C.ink,back((t-.45)/.3));
 if(t>1.45){const v=Math.sin((t-1.35)/2.1*2*PI);arrow(v>0?250:470,Y+125,v>0?0:PI,mix(90,220,Math.abs(v)),'#fff',34);tag('SLIDING BEARING',CX,1235,64,C.ink,'#fff',back((t-1.45)/.3));line([[530,1180],[530,Y+300]],C.ink,9);disc(530,Y+292,13,C.ink)}},
// 5 finger joint from above
(t,d)=>{const k=t<2.5?1-pr(t,1.55,.6)*1:pr(t,2.75,.6),s=t<1.5?.5:0,K=t<1.55?.55:t<2.55?mix(.55,0,pr(t,1.55,.6)):pr(t,2.6,.65),yc=730;g.fillStyle=lerpC('#a9c9a0','#8fbf6b',K);g.fillRect(0,0,W,H);if(K<.3){g.fillStyle=`rgba(244,249,253,${(.3-K)*2.6})`;g.fillRect(0,0,W,H)}
 const gap=mix(165,18,K);const[a,b]=fingers(yc,gap,K);for(const[y,h]of[[-20,a+20],[b,1550-b]]){g.fillStyle='#4a5662';g.fillRect(80,y,920,h);g.fillStyle='#fff';g.fillRect(104,y,14,h);g.fillRect(962,y,14,h)}line([[80,-10],[80,1550]],C.ink,10);line([[1000,-10],[1000,1550]],C.ink,10);line([[80,1550],[1000,1550]],C.ink,10);g.fillStyle='#fff';for(const y of[110,1160,1330])g.fillRect(530,y,20,95);
 // car from above crossing at the start
 if(t<1.75){const y=mix(1650,-350,t/1.6),x=300;g.save();g.translate(x,y);g.fillStyle='rgba(0,0,0,.25)';rr(-112,-205,244,430,60);g.fill();for(const X of[-118,88])for(const Y of[-140,90])box(X,Y,30,80,'#222c36',0,10);box(-108,-210,216,420,C.red,9,60);poly([[-82,-95],[82,-95],[68,-30],[-68,-30]],'#cfeaf6',7);poly([[-68,105],[68,105],[80,150],[-80,150]],'#cfeaf6',7);box(-68,-28,136,130,'#d93622',0,16);box(-92,-204,42,20,C.yel,0,8);box(50,-204,42,20,C.yel,0,8);g.restore()}
 snow(t,cl((.3-K)*4),0,0,W,1500,60);if(K>.6)glow(CX,yc,620,(K-.6)*.6);
 if(t<1.5)tag('VIEW FROM ABOVE',CX,265,62,'#fff',C.ink,back((t-.15)/.3));else if(t<2.6)tag('COLD = OPEN',CX,265,84,COLD,'#fff',back((t-1.55)/.3));else tag('HOT = CLOSED',CX,265,84,HOT,'#fff',back((t-2.6)/.3));
 if(t>1.6){const o=K<.5;for(const x of[200,880]){arrow(x,o?a-15:a-165,o?-PI/2:PI/2,130,C.yel,32);arrow(x,o?b+15:b+165,o?PI/2:-PI/2,130,C.yel,32)}}},
// 6 record joint in Scotland
(t,d)=>{const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'#5d8fb8');q.addColorStop(1,'#d8e9ee');g.fillStyle=q;g.fillRect(0,0,W,H);cloud(200+t*14,300,.7,.8);cloud(800+t*10,240,.6,.7);
 g.fillStyle='#6f9a83';g.beginPath();g.moveTo(-10,640);g.quadraticCurveTo(180,560,420,640);g.quadraticCurveTo(760,690,1100,590);g.lineTo(1100,760);g.lineTo(-10,760);g.fill();g.fillStyle='#3f7fa6';g.fillRect(0,655,W,H);for(let i=0;i<18;i++)line([[fr(hs(i)+t*.015)*1150-60,675+hs(i+9)*85],[fr(hs(i)+t*.015)*1150,675+hs(i+9)*85]],'rgba(255,255,255,.4)',5);
 const gr=pr(t,.1,.9);for(const x of[190,540,890]){for(let i=1;i<=9;i++){const o=i*17.5*gr;line([[x-o,600],[x,600-i*24]],'#fff',3.5);line([[x+o,600],[x,600-i*24]],'#fff',3.5)}poly([[x-13,700],[x-8,350],[x+8,350],[x+13,700]],'#eef3f5',6)}box(-20,596,1120,18,'#3d4854',5);car(mix(-60,1140,fr(t*.17+.2)),597,.17,C.yel,t*20);
 if(t<1.1)tag('THE TWIST',CX,250,80,C.yel,C.ink,back((t-.05)/.3));else tag('SCOTLAND',CX,250,80,C.ink,'#fff',back((t-1.1)/.3));
 // close-up: many small gaps opening together, 2.3 m in all
 const z=back((t-.55)/.4);if(z>0){g.save();g.translate(CX,1030);g.scale(z,z);g.translate(-CX,-1030);g.save();rr(50,745,980,575,44);g.clip();g.fillStyle='#e6f0f5';g.fillRect(0,0,W,H);
  const k=pr(t,2.35,1.35),PX=168,R=880,mv=2.3*PX*k,n=23,bw=7,min=n*bw+6,e=R-min-mv,Y=1085;/* px per metre */
  for(let i=0;i<n;i++){const x=e+(i+.5)*(R-e)/n;g.fillStyle='#26313c';g.fillRect(x-bw/2,Y,bw,64)}line([[e,Y+74],[R,Y+74]],C.ink,14);girder(-900+e,e,Y,125,0,e);box(R,Y,300,250,'#9aa4ad',8);box(R,Y,300,36,'#3d4854',8);
  // person 1.8 m tall for scale
  person(955,Y-3,1.8*PX/446,{});g.setLineDash([16,14]);line([[R-min,Y-130],[R-min,Y+130]],C.red,6);g.setLineDash([]);if(k>.04){dim(e,R-min,Y-95,C.red,13);}
  if(t>2.4)tag((2.3*k).toFixed(1)+' M',330,Y-225,80,C.red,'#fff',back((t-2.4)/.3)*(1+.12*Math.sin(cl((t-3.7)/.35)*PI)));tag('ROAD JOINT',CX,1268,46,C.ink,'#fff',back((t-.9)/.3));g.restore();g.lineWidth=11;g.strokeStyle=C.ink;rr(50,745,980,575,44);g.stroke();g.restore()}},
// 7 wheel thumps over the joint
(t,d)=>{const q=g.createLinearGradient(0,0,0,1300);q.addColorStop(0,'#3b2a6b');q.addColorStop(.6,'#e8745a');q.addColorStop(1,'#ffd08a');g.fillStyle=q;g.fillRect(0,0,W,H);disc(800,640,140,'#ffe49a');g.fillStyle='#5b3b6e';g.beginPath();g.moveTo(-10,900);g.quadraticCurveTo(300,760,600,880);g.quadraticCurveTo(850,950,1100,840);g.lineTo(1100,1300);g.lineTo(-10,1300);g.fill();
 const Y=1040,J=CX,R=205,v=640,T0=.72,T1=2.02,hit=x=>Math.max(0,1-Math.abs(x)/.09),yy=18*(hit(t-T0)-.0)+18*hit(t-T1);
 const gp=mix(34,100,.5-.5*Math.cos(t*1.6));girder(-100,J-gp/2,Y,190,.25,0);girder(J+gp/2,W+100,Y,190,.25,J);box(J-260,Y+235,520,900,'#a98f83',8);box(J-170,Y+190,90,46,C.yel,7,8);box(J+80,Y+190,90,46,C.yel,7,8);
 for(const T of[T0,T1]){const a=t-T;if(a>0&&a<.55)for(let i=0;i<3;i++){const u=a/.55-i*.13;if(u<=0)continue;g.globalAlpha=(1-u)*.95;g.strokeStyle='#fff';g.lineWidth=13;g.beginPath();g.arc(J,Y,90+u*400,PI*1.04,PI*1.96);g.stroke()}g.globalAlpha=1}
 // car body low edge and two wheels, front wheel hits first
 const xf=J+(t-T0)*v,xr=xf-(T1-T0)*v,by=Y-R*1.02-yy*.4;g.save();g.beginPath();g.moveTo(xr-420,by-60);g.lineTo(xr-400,by-270);g.lineTo(xr-180,by-300);g.lineTo(xr+60,by-520);g.lineTo(xf-250,by-520);g.lineTo(xf-60,by-300);g.lineTo(xf+270,by-240);g.quadraticCurveTo(xf+340,by-200,xf+330,by+30);g.lineTo(xr-420,by+30);g.closePath();g.fillStyle=C.red;g.fill();g.lineWidth=12;g.strokeStyle=C.ink;g.stroke();poly([[xr-110,by-305],[xr+78,by-480],[xr+330,by-480],[xr+330,by-305]],'#cfeaf6',9);poly([[xr+370,by-305],[xr+370,by-480],[xf-265,by-480],[xf-110,by-305]],'#cfeaf6',9);box(xf+262,by-180,62,54,C.yel,8,14);g.restore();
 for(const[x,T]of[[xf,T0],[xr,T1]]){const dy=16*hit(t-T);disc(x,Y-R+dy,R+14,'#7c1d14');disc(x,Y-R+dy,R,'#26313c',10);disc(x,Y-R+dy,R*.6,'#dfe5e6',8);for(let i=0;i<5;i++){const a=x/R+i*1.2566;line([[x+Math.cos(a)*28,Y-R+dy+Math.sin(a)*28],[x+Math.cos(a)*R*.52,Y-R+dy+Math.sin(a)*R*.52]],'#8b9aa5',24)}disc(x,Y-R+dy,30,'#8b9aa5',7)}
 for(const T of[T0,T1])if(t>T&&t<T+.6)tag('THUMP',CX,330,120,C.yel,C.ink,back((t-T)/.18));
 if(t>2.65){tag('ROOM TO GROW',CX,330,88,C.grn,'#fff',back((t-2.65)/.3));arrow(J-gp/2-225,Y+110,0,190,'#fff',34);arrow(J+gp/2+225,Y+110,PI,190,'#fff',34)}}];
