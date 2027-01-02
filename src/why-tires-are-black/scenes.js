SHOW={'ten times':'10 times'};
const fr=x=>x-Math.floor(x),hs=i=>fr(Math.sin(i*127.1+3.7)*43758.5453);
const WHT='#f6efdf',WHT2='#d9cfb8',BLK='#2c343d',BLK2='#454f5a';
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),lerpC=(a,b,k)=>{const A=hex(a),B=hex(b);k=cl(k);return'#'+A.map((v,i)=>Math.round(mix(v,B[i],k)).toString(16).padStart(2,'0')).join('')};
function line(p,c,w){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()}
function poly(p,c,w=0,s=C.ink){g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle=c;g.fill();if(w){g.lineWidth=w;g.lineJoin='round';g.strokeStyle=s;g.stroke()}}
function box(x,y,w,h,c,lw=7,r=0){if(w<=0||h<=0)return;rr(x,y,w,h,r);g.fillStyle=c;g.fill();if(lw){g.lineWidth=lw;g.strokeStyle=C.ink;g.stroke()}}
function disc(x,y,r,c,ln=0,lc=C.ink){if(r<1)return;g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill();if(ln){g.lineWidth=ln;g.strokeStyle=lc;g.stroke()}}
function sun(x,y,r,t){for(let i=0;i<12;i++){const q=i*PI/6+t*.5;line([[x+Math.cos(q)*r*1.3,y+Math.sin(q)*r*1.3],[x+Math.cos(q)*r*1.62,y+Math.sin(q)*r*1.62]],C.yel,r*.17)}disc(x,y,r,C.yel)}
function rim(x,y,r,rot,wire){disc(x,y,r,wire?'#8d3b2b':'#dfe5e6',r*.07);if(wire){disc(x,y,r*.84,'#e9dcc0',r*.05);for(let i=0;i<10;i++){const a=rot+i*PI/5;line([[x+Math.cos(a)*r*.2,y+Math.sin(a)*r*.2],[x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82]],'#8d3b2b',r*.1)}disc(x,y,r*.24,'#d9a441',r*.06);return}
 disc(x,y,r*.84,'#54616d',r*.04);for(let i=0;i<5;i++){const a=rot+i*2*PI/5;line([[x+Math.cos(a)*r*.15,y+Math.sin(a)*r*.15],[x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82]],'#dfe5e6',r*.24)}disc(x,y,r*.28,'#dfe5e6',r*.05);for(let i=0;i<5;i++){const a=rot+(i+.5)*2*PI/5;disc(x+Math.cos(a)*r*.16,y+Math.sin(a)*r*.16,r*.035,C.ink)}}
// side view tire. c sidewall, tr tread colour, h tread depth (share of R)
function tire(x,y,R,rot,o={}){const c=o.c||BLK,tr=o.tr||c,h=(o.h??.075)*R,n=o.n||28,wl=o.c===undefined||c===BLK,ol=Math.max(5,R*.03),Rb=R-h;
 if(h>1)for(const q of[0,1]){g.strokeStyle=q?tr:C.ink;g.lineCap='butt';for(let i=0;i<n;i++){const a=rot+i*2*PI/n,s=PI/n*.66+(q?0:ol*.8/R);g.lineWidth=h*2+(q?0:ol*1.6);g.beginPath();g.arc(x,y,Rb,a-s,a+s);g.stroke()}}
 disc(x,y,Rb,tr,ol);disc(x,y,Rb-R*.035,c);if(tr!==c){g.lineWidth=ol*.6;g.strokeStyle=C.ink;g.stroke()}
 const lc=c===BLK?'rgba(255,255,255,.16)':'rgba(16,36,59,.16)';g.lineWidth=R*.022;g.strokeStyle=lc;for(const q of[.85,.69]){g.beginPath();g.arc(x,y,R*q,0,7);g.stroke()}
 g.lineWidth=R*.05;g.lineCap='round';for(let i=0;i<4;i++){const a=rot+i*PI/2;g.beginPath();g.arc(x,y,R*.77,a,a+.42);g.stroke()}
 g.lineWidth=R*.05;g.strokeStyle=c===BLK?'rgba(255,255,255,.20)':'rgba(255,255,255,.85)';g.beginPath();g.arc(x,y,R*.77,-2.5,-1.75);g.stroke();
 rim(x,y,R*.57,rot,o.wire)}
function road(y,t,v,c='#56626e'){g.fillStyle=c;g.fillRect(0,y,W,H);g.fillStyle='rgba(255,255,255,.28)';g.fillRect(0,y,W,10);g.fillStyle='#fff';for(let i=0;i<6;i++){const x=1300-((t*v+i*260)%1560);g.fillRect(x,y+110,130,18)}}
function hills(y,t,v,c,A,s){g.fillStyle=c;g.beginPath();g.moveTo(-10,y+400);for(let x=-10;x<=1100;x+=15)g.lineTo(x,y-A*(.5+.5*Math.sin((x+t*v)*s))-A*.4*Math.sin((x+t*v)*s*2.3+1));g.lineTo(1100,y+400);g.fill()}
// 1910s-style open car, wheels touch y
function oldcar(y,t,R,o,bob=0){const xr=285,xf=800,b=bob*Math.sin(t*23);g.save();g.translate(0,b);
 line([[500,y-R*1.25-215],[440,y-R*1.25-480]],C.ink,14);line([[600,y-R*1.25-130],[628,y-R*1.25-470]],C.ink,14);
 g.beginPath();g.moveTo(150,y-R*1.25-420);g.quadraticCurveTo(180,y-R*1.25-510,400,y-R*1.25-512);g.lineTo(690,y-R*1.25-492);g.lineTo(690,y-R*1.25-462);g.lineTo(180,y-R*1.25-440);g.closePath();g.fillStyle='#3b4652';g.fill();g.lineWidth=9;g.strokeStyle=C.ink;g.stroke();line([[200,y-R*1.25-440],[215,y-R*1.25-220]],C.ink,14);
 {const Q=y-R*1.25;box(455,Q-305,84,170,'#d9793a',9,30);disc(505,Q-345,44,'#d79a6b',9);g.fillStyle='#6b4a2f';g.beginPath();g.arc(505,Q-353,48,PI,0);g.fill();rr(450,Q-362,128,17,8);g.fill()}
 poly([[175,y-R*1.25-250],[345,y-R*1.25-250],[375,y-R*1.25-140],[440,y-R*1.25-140],[455,y-R*1.25-215],[520,y-R*1.25-215],[545,y-R*1.25-130],[640,y-R*1.25-160],[640,y-R*1.25+70],[165,y-R*1.25+70]],o.body,10);
 poly([[640,y-R*1.25-165],[900,y-R*1.25-140],[900,y-R*1.25+70],[640,y-R*1.25+70]],lerpC(o.body,'#10243b',.22),10);for(let i=0;i<5;i++)line([[690+i*32,y-R*1.25-95],[690+i*32,y-R*1.25+5]],C.ink,8);
 box(893,y-R*1.25-160,26,240,'#d9a441',8,8);disc(945,y-R*1.25-60,38,'#d9a441',8);disc(956,y-R*1.25-60,22,'#fff6cf',5);
 line([[512,y-R*1.25-255],[592,y-R*1.25-238]],C.ink,34);line([[512,y-R*1.25-255],[592,y-R*1.25-238]],'#d9793a',20);line([[665,y-R*1.25-165],[600,y-R*1.25-250]],C.ink,12);line([[572,y-R*1.25-225],[622,y-R*1.25-278]],C.ink,14);
 box(130,y-R*1.25+62,810,28,'#3b4652',8,10);g.restore();
 for(const x of[xr,xf]){const r=R*(1-(.085-(o.h??.085)));g.strokeStyle='#3b4652';g.lineWidth=26;g.lineCap='round';g.beginPath();g.arc(x,y-R+b,R*1.2,PI*1.08,PI*1.86);g.stroke();tire(x,y-r,r,t*o.v/R,{...o,wire:1})}}
const wob=(x,t)=>14*Math.sin(x*.028+t*5)+9*Math.sin(x*.061-t*7);
// tire seen at an angle: front ellipse + tread on the left. k = how much tread is black (0..1)
function tire3(x,y,R,rot,k,t){const a=.72,w=R*.62,sx=Math.cos(a),ux=Math.sin(a)*w/2,P=(th,s)=>[x+s*ux+Math.cos(th)*R*sx,y+Math.sin(th)*R];
 // tread silhouette
 const A=[];for(let i=0;i<=40;i++)A.push(P(PI*1.5-i/40*PI,-1));const B=[];for(let i=0;i<=40;i++)B.push(P(PI/2+i/40*PI,1));poly([...A,...B],WHT,14);
 g.save();g.beginPath();[...A,...B].forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.clip();
 const e=y-R+2*R*k;if(k>0){g.fillStyle=BLK;g.fillRect(0,y-R-30,W,e-y+R+(k>=1?60:0)+20)}
 const n=30;for(let i=0;i<n;i++){const th=rot+i*2*PI/n,f=((th%(2*PI))+2*PI)%(2*PI);if(f<PI/2-.1||f>PI*1.5+.1)continue;const Y=y+Math.sin(th)*R,c=Y<e?'rgba(255,255,255,.20)':'rgba(16,36,59,.22)';const q=[P(th,-1),P(th+.11,-.3),P(th+.11,.3),P(th,1)];line(q,c,11)}
 for(const s of[-.3,.3]){const q=[];for(let i=0;i<=40;i++)q.push(P(PI/2+i/40*PI,s));line(q,k>.5?'rgba(255,255,255,.22)':'rgba(16,36,59,.2)',9)}
 if(k>0&&k<1){g.fillStyle=C.yel;g.fillRect(0,e-8,W,16)}g.restore();
 const E=(r,c,l)=>{g.beginPath();g.ellipse(x+ux,y,r*sx,r,0,0,7);g.fillStyle=c;g.fill();if(l){g.lineWidth=l;g.strokeStyle=C.ink;g.stroke()}};
 E(R,WHT,14);g.lineWidth=7;g.strokeStyle='rgba(16,36,59,.16)';for(const q of[.9,.74]){g.beginPath();g.ellipse(x+ux,y,R*q*sx,R*q,0,0,7);g.stroke()}E(R*.6,'#8d3b2b',12);E(R*.5,'#5d2619',6);
 for(let i=0;i<10;i++){const q=rot+i*PI/5;line([[x+ux,y],[x+ux+Math.cos(q)*R*.5*sx,y+Math.sin(q)*R*.5]],'#e9dcc0',17)}E(R*.15,'#d9a441',9)}
// curly rubber chains
function chains(y0,h,t,dy,c,seed){g.lineCap='round';g.lineJoin='round';for(let j=0;j<5;j++)for(let i=0;i<7;i++){const s=seed+j*17+i,X=i*170-40+(j%2)*80,Y=y0+30+j*62;g.strokeStyle=c;g.lineWidth=9;g.beginPath();for(let q=0;q<=22;q++){const x=X+q*9+16*Math.sin(q*.9+s),y=Y+26*Math.sin(q*.62+s*2.1)+4*Math.sin(t*5+s+q*.5);const Y2=y+dy(x,y);q?g.lineTo(x,Y2):g.moveTo(x,Y2)}g.stroke()}}
function stone(x,y){poly([[x-95,y-150],[x-20,y-185],[x+70,y-165],[x+105,y-90],[x+48,y-28],[x+6,y+6],[x-32,y-30],[x-88,y-70]],'#8f99a3',9);poly([[x-60,y-130],[x-12,y-155],[x+30,y-135],[x-25,y-95]],'#b6c0c8')}
function tv(x,y,r,a){g.save();g.globalAlpha=a;for(let i=0;i<3;i++){const X=x+(i-1)*r;g.strokeStyle=C.red;g.lineWidth=16;g.lineCap='round';g.beginPath();for(let q=0;q<=20;q++){const Y=y-q*9,xx=X+17*Math.sin(q*.55+i);q?g.lineTo(xx,Y):g.moveTo(xx,Y)}g.stroke()}g.restore()}
const S=[
// 0 black drains off the tire
(t,d)=>{sky('#ffc23d','#ffe9ad');for(let i=0;i<12;i++){g.save();g.translate(CX,720);g.rotate(i*PI/6+t*.1);g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.moveTo(0,0);g.lineTo(1500,-190);g.lineTo(1500,190);g.fill();g.restore()}
 const R=345,y=720,gy=y+R+6,k=pr(t,1.2,1.0),f=y-R-40+(2*R+90)*k;g.fillStyle='#e2a92c';g.fillRect(0,gy,W,H);
 const pk=pr(t,1.35,1.2);if(pk>0){g.beginPath();g.ellipse(CX,gy+45,430*pk,58*pk,0,0,7);g.fillStyle=BLK;g.fill();g.beginPath();g.ellipse(CX-130*pk,gy+30,110*pk,11*pk,0,0,7);g.fillStyle='rgba(255,255,255,.22)';g.fill()}
 const rot=.25*t;tire(CX,y,R,rot,{c:WHT});
 if(k<1){g.save();g.beginPath();g.moveTo(0,1500);g.lineTo(0,f);for(let x=0;x<=W;x+=12)g.lineTo(x,f+(k>0?wob(x,t):0));g.lineTo(W,1500);g.clip();tire(CX,y,R,rot,{c:BLK});g.restore();}
 if(k>0&&t<2.7)for(let i=0;i<11;i++){const x=CX+(i-5)*56,e=y+Math.sqrt(Math.max(0,R*R-(x-CX)**2)),u=fr(t*1.5+hs(i)),Y=mix(f,gy+30,u*u);if(f<gy&&Y<gy+30&&Y>y-R){g.fillStyle=BLK;g.beginPath();g.ellipse(x,Y,9,20,0,0,7);if(Math.hypot(x-CX,Y-y)>R*.58)g.fill()}}
 if(t<1.35)tag('BLACK?',CX,265,92,C.ink,'#fff',back((t-.15)/.3));else tag('NATURAL = WHITE',CX,265,84,'#fff',C.ink,back((t-1.35)/.3))},
// 1 rubber tree
(t,d)=>{sky('#bfe3c0','#e9f6dc');for(let i=0;i<7;i++){const x=40+i*170,w=34+hs(i)*16;g.fillStyle=i%2?'#a3bf9a':'#93b38c';g.fillRect(x,0,w,1200)}g.fillStyle='#86b56c';g.fillRect(0,1150,W,H);
 for(let i=0;i<16;i++){const x=i*75-10,y=150+40*Math.sin(i*2.3);g.save();g.translate(x,y+6*Math.sin(t*2+i));g.rotate(.5+hs(i));g.fillStyle=i%2?'#3f8f58':'#57a866';g.beginPath();g.ellipse(0,0,95,34,0,0,7);g.fill();g.restore()}
 const x0=250,x1=720;poly([[x0+12,-20],[x1-12,-20],[x1,1000],[x1+50,1210],[x0-50,1210],[x0,1000]],'#a5876a',10);g.save();g.beginPath();g.rect(x0+6,0,x1-x0-12,1195);g.clip();for(let i=0;i<26;i++){const x=x0+20+hs(i)*430,y=hs(i+40)*1150;line([[x,y],[x+6,y+50+hs(i+9)*60]],'rgba(70,45,25,.35)',8)}for(let i=0;i<4;i++){g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.ellipse(x0+70+hs(i+5)*330,120+i*300,60,26,.3,0,7);g.fill()}
 // tapped panel
 poly([[x0-10,380],[x1+10,560],[x1+10,740],[x0-10,560]],'#d8ab7b');for(let i=1;i<5;i++)line([[x0,380+i*36],[x1,560+i*36]],'rgba(120,75,40,.35)',5);g.restore();
 const a=[x0+6,566],b=[x1-60,724];line([a,b],'#6b452a',34);const k=pr(t,-.35,.8);line([a,[mix(a[0],b[0],k),mix(a[1],b[1],k)]],'#fff',20);for(let i=0;i<5;i++){const u=fr(t*.55+i/5);if(u<k)disc(mix(a[0],b[0],u),mix(a[1],b[1],u)-3,14,'#fff')}
 // spout
 const sx=b[0]+22,sy=b[1]+56;if(k>.9)line([b,[b[0]+4,sy-10]],'#fff',20);poly([[b[0]-34,sy-20],[b[0]+62,sy+4],[b[0]+70,sy+34],[b[0]-34,sy+18]],'#9aa7b1',8);if(k>.9)line([[b[0]+4,sy-8],[b[0]+62,sy+10]],'#fff',14);
 const cx=b[0]+66,cy=1005,lv=mix(.28,.72,cl(t/d));
 // wire holder + cup
 line([[x1-170,cy+10],[cx-130,cy+10]],'#6d7a85',12);line([[cx-130,cy+8],[cx+130,cy+8]],'#6d7a85',12);
 const top=cy-10,cup=()=>{g.beginPath();g.moveTo(cx-135,top);g.quadraticCurveTo(cx-120,top+190,cx,top+190);g.quadraticCurveTo(cx+120,top+190,cx+135,top);g.closePath()};cup();g.fillStyle='rgba(190,90,55,1)';g.fill();g.save();cup();g.clip();
 const ly=top+190*(1-lv);g.fillStyle='#8f3f24';g.fillRect(cx-140,top,280,200);g.fillStyle='#fff';g.beginPath();g.moveTo(cx-140,top+210);for(let x=-140;x<=140;x+=10)g.lineTo(cx+x,ly+5*Math.sin(x*.06+t*9));g.lineTo(cx+140,top+210);g.fill();g.restore();cup();g.lineWidth=11;g.strokeStyle=C.ink;g.stroke();
 for(let i=0;i<3;i++){const u=fr(t*1.25+i/3),y=sy+24+(ly-sy-24)*u*u;g.fillStyle='#fff';g.beginPath();g.moveTo(cx,y-46);g.quadraticCurveTo(cx+24,y-8,cx+22,y+4);g.arc(cx,y+4,22,0,PI);g.quadraticCurveTo(cx-24,y-8,cx,y-46);g.fill();g.lineWidth=6;g.strokeStyle=C.ink;g.stroke()}
 tag('RUBBER TREE',CX,285,82,C.ink,'#fff',back((t-.15)/.3));if(t>1.15)tag('MILKY WHITE',330,1290,64,'#fff',C.ink,back((t-1.15)/.3))},
// 2 pale tires wear out
(t,d)=>{sky('#e0c48d','#f6e9c9');disc(880,400,80,'#f7d67a');hills(930,t,70,'#c9ae72',120,.006);hills(1010,t,160,'#a9945a',80,.009);const y=1130;road(y,t,560,'#a58a62');const k=cl((t-.35)/2.3),h=mix(.095,.006,k);
 oldcar(y,t,150,{c:WHT,h,n:22,body:'#2f7f8f',v:560},3);
 for(let i=0;i<26;i++){const T=.4+i*.095,q=t-T;if(q<0||q>.75)continue;const X=(i%2?800:285)-60,v=260+hs(i)*380;g.save();g.translate(X-v*q,Math.min(y-8,y-12-(330+hs(i+3)*260)*q+900*q*q));g.rotate(q*12+i);box(-15,-11,30,22,WHT,5,4);g.restore()}
 const km=Math.round(k*80)*100;box(CX-250,205,500,130,C.ink,0,26);const s=km.toLocaleString('en-US');txt(s+' KM',CX,274,82,'#fff');if(t>2.35)tag('WORN OUT',CX,1288,60,C.red,'#fff',back((t-2.35)/.3))},
// 3 two-roll mill
(t,d)=>{sky('#9fb6c6','#dfe8ec');g.fillStyle='#8297a6';g.fillRect(0,1180,W,H);for(let i=0;i<5;i++){g.fillStyle='rgba(255,255,255,.22)';g.fillRect(60+i*215,250,120,300)}
 const r=205,Y=840,xl=CX-r-27,xr=CX+r+27,m=pr(t,.95,2.0),w=2.1,rot=t*w;box(90,Y+40,900,360,'#4d6273',10,20);box(130,Y+250,820,70,'#3b4d5b',0,12);
 const mil=(x,a)=>{disc(x,Y,r,'#c3cdd1',12);disc(x,Y,r*.82,'#aab7be',0);for(let i=0;i<6;i++){const q=a+i*PI/3;disc(x+Math.cos(q)*r*.56,Y+Math.sin(q)*r*.56,r*.13,'#7f8f9a',6)}disc(x,Y,r*.2,'#6b7b87',8)};
 // rubber band round the left roller
 disc(xl,Y,r+50,lerpC(WHT,BLK,m),11);g.save();g.beginPath();g.arc(xl,Y,r+45,0,7);g.arc(xl,Y,r,0,7,true);g.clip('evenodd');for(let i=0;i<34;i++){const a=rot+hs(i)*2*PI,on=cl((t-1.0-hs(i+7)*1.1)*4)*(1-cl((m-.8)*5)*.8);if(on<=0)continue;g.globalAlpha=on;g.strokeStyle=i%4?BLK:lerpC(WHT,BLK,m*.8);g.lineWidth=10+hs(i+3)*12;g.lineCap='round';g.beginPath();g.arc(xl,Y,r+8+hs(i+20)*34,a,a+.25+hs(i+9)*.45);g.stroke()}g.globalAlpha=1;g.restore();mil(xl,rot);mil(xr,-rot);
 // bank of rubber in the nip
 g.save();g.beginPath();const by=Y-150;g.moveTo(CX-150,by-14);g.quadraticCurveTo(CX-130,by-105,CX+10,by-95+6*Math.sin(t*9));g.quadraticCurveTo(CX+125,by-90,CX+118,by+2);g.quadraticCurveTo(CX+40,by+60,CX+18,Y-10);g.lineTo(CX-6,Y-10);g.quadraticCurveTo(CX-40,by+50,CX-150,by-14);g.closePath();g.fillStyle=lerpC(WHT,BLK,m);g.fill();g.lineWidth=11;g.strokeStyle=C.ink;g.stroke();g.clip();for(let i=0;i<12;i++){const a=t*3+i*.9,on=cl((t-.9-i*.08)*4)*(1-m*.7);g.globalAlpha=Math.max(0,on);g.strokeStyle=BLK;g.lineWidth=12;g.beginPath();g.arc(CX-10,by-25,20+i*9,a,a+1.1);g.stroke()}g.restore();
 // powder from a scoop
 const tip=ss((t-.35)/.5)*(t>2.9?1:1);if(t>.6)for(let i=0;i<80;i++){const u=fr(t*1.5+hs(i)),T=t-u/1.5;if(T<.62)continue;const X=CX+6+(hs(i+50)-.5)*120*(.45+u*.6),YY=mix(490,by-92,u*(.4+.6*u));disc(X,YY,5+hs(i+5)*8,BLK)}
 if(t>.9)for(let i=0;i<7;i++){const u=fr(t*.9+i/7);g.globalAlpha=(1-u)*.22;disc(CX+(i-3)*34*(1+u),by-100-u*50,24+u*40,BLK)}g.globalAlpha=1;
 g.save();g.translate(CX+70,455);g.rotate(mix(.25,-.5,tip));box(150,-22,230,34,'#b06a3a',9,16);g.beginPath();g.ellipse(50,-42,112,44,0,PI,0);g.fillStyle=BLK;g.fill();poly([[-85,-45],[165,-45],[150,45],[-30,45]],'#c3cdd1',10);g.restore();
 if(t>1.15)tag('CARBON BLACK',CX,240,84,BLK,'#fff',back((t-1.15)/.3));else tag('THE SECRET',CX,235,84,C.yel,C.ink,back((t-.1)/.3));if(t>2.2)tag('FINE POWDER',CX,1270,62,'#fff',C.ink,back((t-2.2)/.3))},
// 4 micro view
(t,d)=>{g.fillStyle='#bcd3e0';g.fillRect(0,0,W,H);const pas=[[.35,1.45],[2.15,1.45]],sxs=pas.map(([a,l])=>mix(-170,1250,(t-a)/l));
 [[200,0],[765,1]].forEach(([y0,bk])=>{g.save();rr(50,y0,980,540,44);g.clip();g.fillStyle=bk?'#dff3ea':'#fdeadf';g.fillRect(0,y0,W,540);const Y=y0+250;
  const press=x=>sxs.reduce((a,s)=>a+Math.exp(-(((x-s)/95)**2)),0)*(bk?34:20),worn=x=>sxs.reduce((a,s,i)=>a+cl((s-x-10)/25)*(bk?3:46+22*Math.sin(x*.05+i*2)+14*Math.sin(x*.13+i)),0),top=x=>Y+press(x)+worn(x);
  const path=()=>{g.beginPath();g.moveTo(-10,y0+600);for(let x=-10;x<=1090;x+=8)g.lineTo(x,top(x));g.lineTo(1090,y0+600)};path();g.fillStyle=bk?'#8b959e':WHT;g.fill();g.save();path();g.clip();const dy=(x,y)=>press(x)*Math.exp(-(y-Y)/130);
  chains(Y,300,t,dy,bk?'#f2ead8':'#c9b994',bk?5:40);
  if(bk)for(let j=0;j<4;j++)for(let i=0;i<9;i++){const x=i*125+(j%2)*62+(hs(i+j*9)-.5)*30,y=Y+52+j*72+(hs(i+j*9+50)-.5)*20,Q=y+dy(x,y);for(const[a,b,r]of[[0,0,23],[22,-13,17],[-21,10,16],[10,21,15]])disc(x+a,Q+b,r,BLK);disc(x-6,Q-7,6,'rgba(255,255,255,.35)')}
  g.restore();path();g.lineWidth=12;g.strokeStyle=C.ink;g.stroke();
  sxs.forEach((s,i)=>{if(s>-150&&s<1240)stone(s,top(s)+2)});
  if(!bk)pas.forEach(([a,l],p)=>{for(let i=0;i<16;i++){const T=a+l*(.14+i/16*.76),q=t-T;if(q<0||q>.7)continue;const x0=mix(-170,1250,(T-a)/l);g.save();g.translate(x0-40-(hs(i)*280)*q,Y-20-(300+hs(i+p*20)*330)*q+950*q*q);g.rotate(q*10+i);poly([[-22,-12],[6,-20],[24,2],[4,18],[-18,12]],WHT,7);g.restore()}});
  g.restore();rr(50,y0,980,540,44);g.lineWidth=11;g.strokeStyle=C.ink;g.stroke()});
 tag('PLAIN RUBBER',CX,262,56,C.red,'#fff',back((t-.1)/.3));tag('WITH CARBON BLACK',CX,827,56,C.grn,'#fff',back((t-.35)/.3))},
// 5 ten times longer
(t,d)=>{sky();cloud(250-t*20,250,.7);cloud(850-t*25,400,.6);const k=pr(t,.15,1.45),x0=150,u=77;
 [[560,0],[1010,1]].forEach(([y,b])=>{g.fillStyle='#56626e';g.fillRect(0,y,W,140);g.fillStyle='#fff';for(let i=0;i<=10;i++)g.fillRect(x0+i*u-4,y+12,8,i%5?22:38);const e=b?10*k:Math.min(1,k*10),x=x0+e*u,R=b?125:mix(125,112,e);g.fillStyle=b?C.grn:C.red;g.fillRect(x0,y-14,x-x0,16);if(!b)txt('ABOUT 8,000 KM',x0,y+92,54,'#fff','left');else txt('UP TO 80,000 KM',x0,y+92,54,'#fff','left');
  tire(x,y-14-R,R,(x-x0)/R,{c:b?BLK:WHT,h:b?mix(.095,.05,k):mix(.095,.004,e),n:20})});
 if(t>.2){tag('WHITE',590,470,58,'#fff',C.ink,back((t-.2)/.3))}
 if(t>1.25)tag('UP TO 10X',400,855,104,C.yel,C.ink,back((t-1.25)/.3))},
// 6 sunlight, then heat
(t,d)=>{const P=pr(t,1.95,.35);g.save();g.translate(-W*P,0);g.save();g.beginPath();g.rect(0,0,W,H);g.clip();sky('#62b5e2','#d5eef6');g.fillStyle='#d8c08c';g.fillRect(0,1130,W+4,H);sun(CX,330,95,t);
 const R=225,y=1130-R;[[280,0],[800,1]].forEach(([x,b])=>{tire(x,y,R,0,{c:b?BLK:WHT,n:24});
  const dx=CX-x,dy=330-y,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;for(let i=-2;i<=2;i++){const ox=-uy*i*62,oy=ux*i*62,hit=Math.sqrt(R*R-(i*62)**2)+8,u=fr(t*1.3+hs(i+9)),a=mix(L-165,hit+70,u),X=x+ux*a+ox,Y=y+uy*a+oy;g.globalAlpha=Math.min(1,u*5);arrow(X,Y,Math.atan2(-uy,-ux),76,b?'#ffb02e':'#ffb02e',20);g.globalAlpha=1}
  if(!b){const c=pr(t,.35,1.2);for(let i=0;i<15;i++){const a=-2.75+i*.43,l=c*(.7+hs(i)*.5)*.34*R;if(l<4)continue;const q=[];for(let j=0;j<=4;j++){const rr0=R*.97-l*j/4,aa=a+(j%2?.05:-.03)*(j?1:0);q.push([x+Math.cos(aa)*rr0,y+Math.sin(aa)*rr0])}line(q,C.ink,9);line([q[2],[q[2][0]+22*Math.cos(a+1.2),q[2][1]+22*Math.sin(a+1.2)]],C.ink,7)}}});
 if(t>.75){tag('CRACKS',280,1215,60,C.red,'#fff',back((t-.75)/.3));tag('PROTECTED',800,1215,60,C.grn,'#fff',back((t-.95)/.3))}
 // heat
 g.restore();g.translate(W,0);g.beginPath();g.rect(-1,0,W+2,H);g.clip();sky('#22344c','#5f7388');const ry=1130;road(ry,t,620,'#3b4652');const R2=320,x2=CX,y2=ry-R2,q=cl((t-1.9)/1.6);glow(x2,y2,R2*1.55,.55);tire(x2,y2,R2,t*2,{c:BLK});
 g.save();g.globalCompositeOperation='source-atop';g.strokeStyle=`rgba(255,80,40,${.75-.3*q})`;g.lineWidth=40;g.beginPath();g.arc(x2,y2,R2*.93,0,7);g.stroke();g.restore();
 for(let i=0;i<9;i++){const a=-PI+.12+i*(PI-.24)/8,u=fr(t*1.1+i*.37),r=R2+30+u*130;g.save();g.translate(x2+Math.cos(a)*r,y2+Math.sin(a)*r);g.rotate(a);g.globalAlpha=Math.sin(u*PI);g.strokeStyle='#ff7a45';g.lineWidth=17;g.lineCap='round';g.beginPath();for(let j=0;j<=14;j++){const X=j*7,YY=13*Math.sin(j*.75);j?g.lineTo(X,YY):g.moveTo(X,YY)}g.stroke();g.restore()}
 g.restore();if(P>.5)tag('HEAT OUT',CX,215,84,C.red,'#fff',back((t-2.15)/.3));else if(P<.01)tag('SUNLIGHT',CX,545,62,C.ink,'#fff',back((t-.15)/.3))},
// 7 only the tread -> whitewalls
(t,d)=>{const P=pr(t,2.75,.4);g.save();g.translate(-W*P,0);g.save();g.beginPath();g.rect(0,0,W,H);g.clip();sky('#f0b24a','#ffe6b0');g.fillStyle='#b9813a';g.fillRect(0,1150,W+4,H);g.fillStyle='rgba(16,36,59,.18)';g.beginPath();g.ellipse(CX,1155,330,30,0,0,7);g.fill();const k=pr(t,1.0,1.15);tire3(CX-20,790,360,0,k,t);
 if(t<.9)tag('THE TWIST',CX,290,88,C.yel,C.ink,back((t-.05)/.3));else tag('BLACK TREAD ONLY',CX,290,80,C.ink,'#fff',back((t-.95)/.3));
 g.restore();g.translate(W,0);g.beginPath();g.rect(-1,0,W+2,H);g.clip();sky('#7cc6e8','#e3f3f5');cloud(260-(t-2.7)*20,420,.9);hills(960,t,80,'#9cc58a',130,.006);hills(1030,t,190,'#6fa765',70,.01);road(1130,t,620);if(P>0)oldcar(1130,t,160,{c:WHT,tr:BLK,h:.08,n:24,body:'#a8322a',v:620},3);g.restore();
 if(t>3.3)tag('WHITEWALLS',CX,255,92,C.ink,'#fff',back((t-3.3)/.3))},
// 8 payoff
(t,d)=>{const q=g.createLinearGradient(0,0,0,1150);q.addColorStop(0,'#31265e');q.addColorStop(.6,'#e0664f');q.addColorStop(1,'#ffcf86');g.fillStyle=q;g.fillRect(0,0,W,H);disc(CX,760,430,'#ffe08f');hills(1010,t,90,'#6b3c66',110,.005);hills(1090,t,220,'#44294f',60,.009);const y=1180;road(y,t,1100,'#2f3844');
 for(let i=0;i<8;i++){const x=W+200-((t*1300+i*271)%1500);line([[x,420+i*88],[x+170,420+i*88]],'rgba(255,255,255,.55)',8)}
 const R=330*(.9+.1*back(t/.35)),b=5*Math.abs(Math.sin(t*13));tire(CX,y-R-b,R,t*3.4,{c:BLK});
 for(let i=0;i<12;i++){const u=fr(t*2+hs(i));disc(CX-120-u*430,y-10-70*Math.sin(u*PI)*hs(i+4),(6+hs(i+2)*9)*(1-u)+2,'#8c8fa0')}
 if(t>1.4)tag('BUILT TO LAST',CX,255,92,C.yel,C.ink,back((t-1.4)/.3));else tag('NOT A STYLE',CX,255,84,'#fff',C.ink,back((t-.1)/.3))}];
