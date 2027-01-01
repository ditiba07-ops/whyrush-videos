SHOW={'thirty-eight times':'38 times'};
const RC=['#ff4a3a','#ff9430','#ffd83d','#4fd07a','#3f9bff','#9a6bff'],WL=[150,132,118,106,92,82];
const fr=x=>x-Math.floor(x),hs=i=>fr(Math.sin(i*127.1+3.7)*43758.5453);
function halo(x,y,r,c,a=1){if(r<1)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(.35,`rgba(${c},${a*.45})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function disc(x,y,r,c,ln=0){if(r<1)return;g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill();if(ln){g.lineWidth=ln;g.strokeStyle=C.ink;g.stroke()}}
function grad(y0,y1,st){const q=g.createLinearGradient(0,y0,0,y1);st.forEach((c,i)=>q.addColorStop(i/(st.length-1),c));g.fillStyle=q;g.fillRect(0,0,W,H)}
function stars(t,n=70){for(let i=0;i<n;i++){g.globalAlpha=.35+.5*Math.abs(Math.sin(t*1.5+i));disc(hs(i)*W,hs(i+200)*1900,2+hs(i+400)*4,'#fff')}g.globalAlpha=1}
// red sunset over the sea; horizon hy, sun height sy
function sunset(t,sx,sy,hy,r){grad(0,hy,['#3b2a68','#a8406e','#f2643f','#ffb04a']);halo(sx,sy,r*3.4,'255,190,80',.75);
 disc(sx,sy,r,'#ff4326');const q=g.createLinearGradient(0,sy-r,0,sy+r);q.addColorStop(0,'#ff7a32');q.addColorStop(1,'#f22f2a');disc(sx,sy,r,q);
 for(let i=0;i<5;i++){const x=fr(hs(i)+t*.012*(1+i%3))*1500-200,y=hy-760+i*125;g.fillStyle=i%2?'rgba(255,150,110,.5)':'rgba(120,50,110,.45)';rr(x,y,330+i*30,26,13);g.fill();rr(x+70,y-22,190,26,13);g.fill()}
 const w=g.createLinearGradient(0,hy,0,1500);w.addColorStop(0,'#d9584a');w.addColorStop(.35,'#7b3566');w.addColorStop(1,'#2a1f4f');g.fillStyle=w;g.fillRect(0,hy,W,H);
 for(let i=0;i<15;i++){const y=hy+14+i*i*1.9+i*9,ww=(r*1.5-i*6)*(.7+.35*Math.sin(t*3+i*1.9));g.fillStyle=`rgba(255,${190-i*6},90,${.9-i*.045})`;rr(sx-ww+14*Math.sin(t*2+i),y,Math.max(4,ww*2),9+i*.8,6);g.fill()}}
// travelling wave between x0 and x1, packed to offset function
function wavy(x0,x1,yf,wl,amp,ph,col,lw){g.strokeStyle=col;g.lineWidth=lw;g.lineCap='round';g.lineJoin='round';g.beginPath();for(let x=x0;x<=x1;x+=5){const y=yf(x)+amp(x)*Math.sin((x/wl)*2*PI-ph);x>x0?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
// short wave packet flying along angle a
function packet(x,y,a,wl,col,t,al=1,s=1){if(al<=0)return;g.save();g.globalAlpha=al;g.translate(x,y);g.rotate(a);g.scale(s,s);for(const[c,l]of[['rgba(255,255,255,.9)',19],[col,11]]){g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.lineJoin='round';g.beginPath();for(let i=-58;i<=58;i+=3){const v=24*Math.cos(i/58*PI/2)*Math.sin(i/wl*2*PI-t*9);i>-58?g.lineTo(i,v):g.moveTo(i,v)}g.stroke()}g.restore()}
function air(x,y,a,s,hit=0){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);if(hit>0){g.globalAlpha=hit*.7;disc(0,0,78,'#bfe0ff');g.globalAlpha=1}disc(-19,0,27,'#eef6fb',6);disc(19,0,27,'#cfdfe9',6);disc(-27,-9,6,'#fff');disc(12,-9,6,'#fff');g.restore()}
// ---- earth seen from the side: centre (EX,EY), radius ER, air thickness EA
const EX=850,EY=2130,ER=1100,EA=190;
function planet(t,sk){g.fillStyle='#0c1838';g.fillRect(0,0,W,H);stars(t,60);
 const q=g.createRadialGradient(EX,EY,ER-5,EX,EY,ER+EA);q.addColorStop(0,sk||'#58b4ee');q.addColorStop(.75,'#2f72c4');q.addColorStop(1,'#25509c');disc(EX,EY,ER+EA,q);g.beginPath();g.arc(EX,EY,ER+EA,0,7);g.setLineDash([22,16]);g.lineWidth=6;g.strokeStyle='rgba(255,255,255,.8)';g.stroke();g.setLineDash([]);
 disc(EX,EY,ER,'#4fa564');g.beginPath();g.arc(EX,EY,ER,0,7);g.lineWidth=14;g.strokeStyle='#8bd68c';g.stroke();disc(EX,EY,ER-70,'#3c8a57')}
const onE=a=>[EX+ER*Math.sin(a),EY-ER*Math.cos(a)];
function man(a,s){const[x,y]=onE(a);g.save();g.translate(x,y);g.rotate(a);g.scale(-1,1);person(0,0,s);g.restore()}
function sunD(x,y,r){halo(x,y,r*2.6,'255,240,180',.7);disc(x,y,r,'#fffbea');g.lineWidth=8;g.strokeStyle='#ffe27a';g.stroke()}
function beam(x0,y0,x1,y1,c,w,t){g.lineCap='round';g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=w*.35;g.setLineDash([26,34]);g.lineDashOffset=-t*260;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.setLineDash([])}
const TY=EY-ER-66; // eye height of the watcher
// sun height k: 1 overhead, 0 on the horizon
function sunRay(t,k){const a=mix(PI,PI/2*3,1-k),px=EX,py=TY,D=mix(740,690,k),ux=Math.sin(a+0)*1,uy=Math.cos(a);// a=PI up, 3PI/2 left
 const sx=px+ux*D,sy=py+uy*D;const b=(px-EX)*ux+(py-EY)*uy,c=(px-EX)**2+(py-EY)**2-(ER+EA)**2,s=-b+Math.sqrt(b*b-c);const ax=px+ux*s,ay=py+uy*s;
 beam(sx,sy,ax,ay,'#fff3b8',20,t);beam(ax,ay,px,py,k<.02?'#ff8a3a':'#ffd23f',30,t);disc(ax,ay,16,'#fff',7);sunD(sx,sy,72);return[ax,ay]}
function meter(y,n,col,lab,num,k){g.save();g.globalAlpha=cl(k*2);txt(lab,90,y-42,42,'#fff','left');for(let i=0;i<n;i++){rr(90+i*23.6,y-16,18,46,5);g.fillStyle=col;g.fill()}if(num)txt(num,990,y-42,54,'#fff','right');g.restore()}
const BL=[...Array(46)].map((_,i)=>({r:hs(i),q:hs(i+50),s:hs(i+90)}));
const S=[
// 0 one sun, half seen from the ground, half from space
(t,d)=>{const r=270,sy=690+t*10,hy=1120;sunset(t,CX,sy,hy,r);const k=pr(t,1.72,.55),x=mix(W+20,CX,k);
 if(k>0){g.save();g.beginPath();g.rect(x,0,W,H);g.clip();g.fillStyle='#070d24';g.fillRect(0,0,W,H);stars(t,110);halo(CX,sy,r*2,'255,255,255',.55);disc(CX,sy,r,'#ffffff');g.restore();g.fillStyle='#fff';g.fillRect(x-7,0,14,H)}
 tag('FROM EARTH',mix(CX,275,k),300,58,C.red,'#fff',back((t-.25)/.3));if(t>2.15)tag('FROM SPACE',805,300,58,'#fff',C.ink,back((t-2.15)/.3))},
// 1 the white beam opens into six colours
(t,d)=>{g.fillStyle='#0c1838';g.fillRect(0,0,W,H);stars(t,50);const o=back((t-.75)/.6)*(t>.75),x1=mix(200,1120,pr(t,.05,.5)),sp=x=>o*ss((x-330)/330);
 if(x1>230){g.save();g.globalAlpha=1;for(let i=0;i<6;i++){const off=(i-2.5)*142;const yf=x=>CY+off*sp(x);if(sp(x1)>0||1){const am=x=>34*sp(x);wavy(200,x1,yf,WL[i],am,t*8,RC[i],26)}}
  g.restore();const q=g.createLinearGradient(330,0,560,0);q.addColorStop(0,'#fff');q.addColorStop(1,`rgba(255,255,255,${1-cl(o)})`);g.fillStyle=q;rr(190,CY-32,x1-190,64,20);g.fill()}
 sunD(120,CY,165);tag('WHITE LIGHT',CX,285,66,'#fff',C.ink,back((t-.1)/.3));if(t>1.5)tag('= ALL THE COLORS',CX,1290,62,C.yel,C.ink,back((t-1.5)/.3))},
// 2 blue bounces off air, red passes
(t,d)=>{const sk=pr(t,2.25,.7);grad(0,1500,['#14315f','#2c5f97']);if(sk>0){g.save();g.globalAlpha=sk;grad(0,1500,['#2c8be6','#a9dcf8']);g.restore();cloud(190-t*12,430,.8*sk+.01,sk)}
 const A=[[330,560],[610,770],[860,540],[300,980],[800,1010],[560,420],[590,1150]];const hit=A.map(()=>0),P=[];
 // blue packets: hit molecule j, leave at a new angle
 for(let i=0;i<22;i++){const j=i%7,m=A[j],t0=-.9+i*.24,u=t-t0,v=760,Th=(m[0]+120)/v;if(u<0)continue;if(u<Th)P.push([-120+u*v,m[1],0,i%3?4:5,1]);else{const w=u-Th,a=[-2.3,1.9,-1.1,2.6,1.1,-2.7,.75][j]+(i>6?(i%2?1.3:-.9):0);hit[j]=Math.max(hit[j],1-w/.3);P.push([m[0]+Math.cos(a)*w*v*.8,m[1]+Math.sin(a)*w*v*.8,a,i%3?4:5,1-cl((w-1.1)/.3)])}}
 for(let i=0;i<18;i++){const y=[665,880,1075][i%3],u=t+.9-i*.3;if(u>0)P.push([-120+u*760,y,0,i%2?0:1,1])}
 A.forEach((m,j)=>air(m[0]+7*Math.sin(t*2+j),m[1]+7*Math.cos(t*2.3+j),j*1.1+t*.7,1,cl(hit[j])));
 for(const[x,y,a,c,al]of P)packet(x,y,a,[58,50,44,40,31,27][c],RC[c],t,al);
 if(sk<.5)tag('AIR, ZOOMED IN',CX,270,58,C.ink,'#fff',back((t-.15)/.3));else tag('BLUE EVERYWHERE',CX,270,66,'#1f6fe0','#fff',back((t-2.6)/.3))},
// 3 midday
(t,d)=>{planet(t);sunRay(t,1);man(0,.15);tag('MIDDAY',330,300,70,C.yel,C.ink,back((t-.1)/.3));if(t>.9){const k=back((t-.9)/.3);tag('AIR',330,930,54,'#fff','#2f72c4',k);}
 if(t>1.25)meter(1215,1,C.yel,'AIR CROSSED: MIDDAY','1x',back((t-1.25)/.3))},
// 4 sunset path, with a true-to-scale meter
(t,d)=>{const k=1-pr(t,0,.95);planet(t);sunRay(t+2.8,k);man(0,.15);if(k>.5)tag('MIDDAY',330,300,70,C.yel,C.ink,1-pr(t,.08,.2));else tag('SUNSET',CX,300,70,C.red,'#fff',back((t-.75)/.3));
 const n=Math.round(mix(1,38,pr(t,.9,1.2)));if(n>1){meter(1215,n,'#ff8a3a','AIR CROSSED: SUNSET',n+'x',1);rr(90,1199,18,46,5);g.fillStyle=C.yel;g.fill()}else meter(1215,1,C.yel,'AIR CROSSED: MIDDAY','1x',1);if(t>2.1)tag('UP TO 38x THE AIR',CX,440,66,'#fff',C.ink,back((t-2.1)/.3))},
// 5 the long trip: blue leaves the beam, warm colours arrive
(t,d)=>{const q=g.createLinearGradient(0,0,W,0);q.addColorStop(0,'#3a78b8');q.addColorStop(.5,'#8d7fae');q.addColorStop(1,'#ffa15c');g.fillStyle=q;g.fillRect(0,0,W,H);const y0=720;
 const b=g.createLinearGradient(0,0,900,0);b.addColorStop(0,'rgba(255,255,255,.95)');b.addColorStop(.45,'rgba(255,225,120,.9)');b.addColorStop(1,'rgba(255,90,50,.9)');g.fillStyle=b;g.fillRect(0,y0-105,870,210);
 for(let i=0;i<16;i++)air(70+hs(i)*760,(i%2?330+hs(i+9)*230:880+hs(i+9)*230)+8*Math.sin(t*2+i),i+t*.6,.55);
 for(let i=0;i<60;i++){const c=[4,0,5,1,4,2,5,0,3,1][i%10],u=t+1.6-i*.1;if(u<0)continue;const v=430,yy=y0+(hs(i+7)-.5)*150,xe=c>3?130+hs(i+31)*420:c==3?560+hs(i)*130:9999,x=-60+u*v;if(x<xe){if(x<850)packet(x,yy,0,[58,50,44,40,31,27][c],RC[c],t,1,.8)}else{const w=(x-xe)/v,a=(i%4<2?-1:1)*(.7+hs(i+3)*1.5);packet(xe+Math.cos(a)*w*v,yy+Math.sin(a)*w*v,a,[58,50,44,40,31,27][c],RC[c],t,1-cl((w-.9)/.4),.8)}}
 g.fillStyle='#4a3357';g.fillRect(0,1190,W,H);g.fillStyle='#6b4668';g.fillRect(0,1190,W,16);
 g.save();g.translate(915,1195);g.scale(-1,1);person(0,0,1.18);g.restore();halo(900,y0+10,150,'255,110,50',.45);
 if(t>.9&&t<2.55)tag('BLUE LEAVES',360,265,64,'#1f6fe0','#fff',back((t-.9)/.3));if(t>2.55)tag('RED ARRIVES',740,265,64,C.red,'#fff',back((t-2.55)/.3))},
// 6 the same beam gives someone else a blue sky
(t,d)=>{g.save();const z=1.05+.13*ss(t/2);g.translate(480,1000);g.scale(z,z);g.translate(-480,-1000);planet(t);const a=-.33,[bx,by]=onE(a);halo(bx,by-60,330,'90,190,255',.95*pr(t,.9,.7));halo(EX+20,TY,230,'255,90,40',.8);disc(EX,EY,ER,'#4fa564');g.beginPath();g.arc(EX,EY,ER,0,7);g.lineWidth=14;g.strokeStyle='#8bd68c';g.stroke();disc(EX,EY,ER-70,'#3c8a57');
 const y=TY;beam(120,y,300,y,'#fff3b8',20,t);const q=g.createLinearGradient(300,0,EX,0);q.addColorStop(0,'#fff3b8');q.addColorStop(.5,'#ffc44a');q.addColorStop(1,'#ff4a30');beam(300,y,EX-20,y,q,30,t);sunD(110,y,72);
 if(t>.55)for(let i=0;i<30;i++){const u=t-.55-i*.11;if(u<0||u>1)continue;const sx=330+hs(i)*220,up=i%3==0,tx=up?sx+(hs(i+5)-.4)*260:bx+(hs(i+9)-.5)*190,ty=up?y-210:by-60;g.globalAlpha=up?1-u:1-cl((u-.8)/.2);disc(mix(sx,tx,u),mix(y,ty,u),15,'#2f8dff',0);g.lineWidth=6;g.strokeStyle='#fff';g.stroke();g.globalAlpha=1}
 man(0,.2);man(a,.2);g.restore();
 if(t>.25)tag('RED SUNSET',810,740,54,C.red,'#fff',back((t-.25)/.3));if(t>1.9)tag('BLUE SKY',390,1260,64,'#1f6fe0','#fff',back((t-1.9)/.3));if(t>1.0)tag('SAME SUNLIGHT',CX,330,70,'#fff',C.ink,back((t-1)/.3))},
// 7 Mars
(t,d)=>{const sy=mix(660,800,t/d),hy=1010;grad(0,hy,['#5d4a40','#8a705d','#a89583']);halo(CX,sy,640,'120,190,240',.95);halo(CX,sy,260,'215,242,255',.95);disc(CX,sy,62,'#ffffff');
 g.fillStyle='#7d5646';g.beginPath();g.moveTo(-10,hy+30);g.lineTo(130,hy-70);g.lineTo(330,hy-95);g.lineTo(470,hy+5);g.lineTo(640,hy+15);g.lineTo(790,hy-60);g.lineTo(960,hy-50);g.lineTo(1100,hy+20);g.lineTo(1100,1300);g.lineTo(-10,1300);g.fill();
 g.fillStyle='#6a3f30';g.beginPath();g.moveTo(-10,1090);g.quadraticCurveTo(300,1030,600,1080);g.quadraticCurveTo(880,1120,1100,1050);g.lineTo(1100,1930);g.lineTo(-10,1930);g.fill();
 for(let i=0;i<20;i++){const x=hs(i+3)*1080,y=1130+hs(i+60)*190,r=14+hs(i+20)*34*(y/1200);g.fillStyle='#42251d';g.beginPath();g.ellipse(x,y,r*1.25,r*.7,0,0,7);g.fill();g.fillStyle='#93604a';g.beginPath();g.ellipse(x,y-r*.22,r*.95,r*.4,0,0,7);g.fill()}
 for(let i=0;i<90;i++){g.globalAlpha=.3+.5*hs(i+8);disc(fr(hs(i)+t*(.05+.1*hs(i+4)))*1120-20,200+hs(i+70)*1000+10*Math.sin(t*2+i),2+hs(i+2)*5,'#e5c3a0')}g.globalAlpha=1;
 tag('MARS',CX,290,92,'#b5482c','#fff',back((t-.1)/.3));if(t>1.75)tag('BLUE SUNSET',CX,1260,68,'#1f6fe0','#fff',back((t-1.75)/.3))},
// 8 payoff
(t,d)=>{const hy=1060,sy=mix(770,830,t/d);sunset(t+5,CX,sy,hy,mix(215,235,t/d));
 for(let i=0;i<34;i++){const u=(t-.9-i*.05)/1.3;if(u<=0||u>=1)continue;const a=-PI*(.08+.84*hs(i+11)),r=230+u*720;packet(CX+Math.cos(a)*r,sy+Math.sin(a)*r,a,i%3?31:27,RC[i%3?4:5],t,Math.min(1,u*6)*(1-u),.85)}
 g.fillStyle='#1c1438';g.beginPath();g.moveTo(-10,1210);g.quadraticCurveTo(300,1150,620,1215);g.quadraticCurveTo(880,1260,1100,1190);g.lineTo(1100,1930);g.lineTo(-10,1930);g.fill();
 g.save();g.fillStyle=g.strokeStyle='#1c1438';for(const[x,s]of[[215,.62],[310,.5]]){g.save();g.translate(x,1182);g.scale(s,s);g.lineCap='round';g.lineWidth=36;g.beginPath();g.moveTo(0,-150);g.lineTo(-22,0);g.moveTo(0,-150);g.lineTo(22,0);g.stroke();rr(-48,-330,96,200,36);g.fill();g.beginPath();g.arc(4,-382,50,0,7);g.fill();g.restore()}g.restore();
 if(t>1.5)tag('SUNLIGHT MINUS BLUE',CX,320,66,'#fff',C.ink,back((t-1.5)/.3))}];
