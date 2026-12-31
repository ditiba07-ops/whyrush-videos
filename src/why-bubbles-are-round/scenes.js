SHOW={};
const RIM=['#ff9ad5','#ffe27a','#8df5c8','#7fd4ff','#c9a2ff','#ff9ad5'];
const deep=()=>sky('#173f78','#6fb3da');
// soap bubble; rf(angle) gives the outline radius (1 = R)
function bub(x,y,R,rf=()=>1,rot=0,a=1){if(R<3)return;g.save();g.translate(x,y);g.globalAlpha*=a;const path=()=>{g.beginPath();for(let i=0;i<=120;i++){const q=i/120*2*PI,r=R*rf(q);i?g.lineTo(r*Math.cos(q),r*Math.sin(q)):g.moveTo(r*Math.cos(q),r*Math.sin(q))}g.closePath()};
 path();let q=g.createRadialGradient(0,0,R*.3,0,0,R*1.1);q.addColorStop(0,'rgba(255,255,255,.06)');q.addColorStop(.65,'rgba(190,225,255,.18)');q.addColorStop(1,'rgba(255,225,250,.62)');g.fillStyle=q;g.fill();
 g.save();g.clip();q=g.createConicGradient(rot,0,0);RIM.forEach((c,i)=>q.addColorStop(i/5,c));g.strokeStyle=q;g.globalAlpha=.35*g.globalAlpha;g.lineWidth=R*.32;path();g.stroke();g.restore();
 g.strokeStyle=q;g.lineWidth=Math.max(5,R*.05);path();g.stroke();
 g.lineCap='round';g.strokeStyle='rgba(255,255,255,.92)';g.lineWidth=R*.075;g.beginPath();g.arc(0,0,R*.74,PI*1.08,PI*1.36);g.stroke();g.beginPath();g.arc(0,0,R*.74,PI*1.44,PI*1.47);g.stroke();g.globalAlpha*=.6;g.beginPath();g.arc(0,0,R*.76,PI*.18,PI*.32);g.stroke();g.restore()}
// squarish (n>2) outline and a damped wobble
const sq=n=>q=>1/Math.pow(Math.pow(Math.abs(Math.cos(q)),n)+Math.pow(Math.abs(Math.sin(q)),n),1/n);
const wob=(t,a=.12,m=2)=>q=>1+a*Math.exp(-2.6*t)*Math.cos(13*t)*Math.cos(m*q);
function drift(t,n=7){for(let i=0;i<n;i++){const x=(i*337+90)%1080+30*Math.sin(t*.8+i),y=1650-((t*(60+i%3*25)+i*263)%1650);bub(x,y,20+i%3*14,undefined,i,.45)}}
function lines(x,y,R,n,col,t,inw){for(let i=0;i<n;i++){const a=i/n*2*PI+PI/n,p=20*Math.sin(t*7);const L=125;const r=inw?R+L+28-p:R-L-34+p;arrow(x+r*Math.cos(a),y+r*Math.sin(a),inw?a+PI:a,L,col,34)}}
function skin(k,w,x,y,col,n){rr(x,y,Math.max(70,w*k),84,42);g.fillStyle=col;g.fill();if(k>.5)txt(n,x+38,y+45,44,'#fff','left')}
// ---- 3D cube frame, films and centre bubble
const V=[];for(const a of[-1,1])for(const b of[-1,1])for(const c of[-1,1])V.push([a,b,c]);
const ED=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)if(V[i].filter((v,k)=>v!==V[j][k]).length===1)ED.push([V[i],V[j]]);
function P(p,yaw,o){const pt=.42,c=Math.cos(yaw),s=Math.sin(yaw),x=p[0]*c+p[2]*s,z=-p[0]*s+p[2]*c,y=p[1]*Math.cos(pt)-z*Math.sin(pt),w=p[1]*Math.sin(pt)+z*Math.cos(pt),f=1/(1-w*.09);return[o.x+x*o.s*f,o.y+y*o.s*f,w]}
// inner surface: h = half sizes, k = roundness (1 = sphere of radius 1.24h, same volume as the cube)
const inr=(p,h,k)=>{const m=Math.hypot(...p);return p.map((v,i)=>h[i]*mix(v,v/m*1.24,k))};
const seg=(e,u)=>e[0].map((v,i)=>mix(v,e[1][i],u));
function films(yaw,o,h,k,a){g.save();for(const e of ED){g.beginPath();g.moveTo(...P(e[0],yaw,o).slice(0,2));g.lineTo(...P(e[1],yaw,o).slice(0,2));for(let i=10;i>=0;i--)g.lineTo(...P(inr(seg(e,i/10),h,k),yaw,o).slice(0,2));g.closePath();const p=P(e[0],yaw,o),q=P(e[1],yaw,o),L=g.createLinearGradient(p[0],p[1],q[0]+1,q[1]+1);L.addColorStop(0,'#ff9ad5');L.addColorStop(.5,'#8df5c8');L.addColorStop(1,'#7fd4ff');g.fillStyle=L;g.globalAlpha=.17*a;g.fill()}
 if(h[2]<h[0]*.6){g.beginPath();[[-1,-1],[1,-1],[1,1],[-1,1]].forEach((c,i)=>{const p=P([c[0]*h[0],c[1]*h[1],0],yaw,o);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.globalAlpha=.4*a;g.fillStyle='#ffc4ea';g.fill();g.globalAlpha=.9*a;g.strokeStyle='#dff4ff';g.lineWidth=5;g.stroke()}
 g.globalAlpha=.75*a;g.strokeStyle='#dff4ff';g.lineWidth=4;for(const v of V){g.beginPath();g.moveTo(...P(v,yaw,o).slice(0,2));g.lineTo(...P(inr(v,h,k),yaw,o).slice(0,2));g.stroke()}g.restore()}
function frame(yaw,o,front,a=1){g.save();g.globalAlpha=a;g.lineCap='round';for(const e of ED){const p=P(e[0],yaw,o),q=P(e[1],yaw,o);if((p[2]+q[2]>0)!==front)continue;g.strokeStyle=C.ink;g.lineWidth=30;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke();g.strokeStyle=front?C.yel:'#d9a92a';g.lineWidth=18;g.stroke()}g.restore()}
function hull(pts){pts=pts.map(p=>[p[0],p[1]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const f=q=>{const r=[];for(const p of q){while(r.length>1&&(r[r.length-1][0]-r[r.length-2][0])*(p[1]-r[r.length-2][1])-(r[r.length-1][1]-r[r.length-2][1])*(p[0]-r[r.length-2][0])<=0)r.pop();r.push(p)}r.pop();return r};return f(pts).concat(f(pts.reverse()))}
// bulging cube bubble in 3D
function cubeb(yaw,o,h,k,a=1){const N=20,pts=[];for(let ax=0;ax<3;ax++)for(const s of[-1,1])for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){const p=[];p[ax]=s;p[(ax+1)%3]=i/N*2-1;p[(ax+2)%3]=j/N*2-1;pts.push(P(inr(p,h,k),yaw,o))}
 const hu=hull(pts),R=o.s*h[0]*1.35;g.save();g.globalAlpha=a;g.beginPath();hu.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();const c=P([0,0,0],yaw,o);let q=g.createRadialGradient(c[0]-R*.3,c[1]-R*.4,R*.1,c[0],c[1],R*1.2);q.addColorStop(0,'rgba(255,255,255,.62)');q.addColorStop(.55,'rgba(170,220,255,.42)');q.addColorStop(1,'rgba(255,160,225,.66)');g.fillStyle=q;g.fill();q=g.createConicGradient(.6,c[0],c[1]);RIM.forEach((c,i)=>q.addColorStop(i/5,c));g.strokeStyle=q;g.lineWidth=12;g.lineJoin='round';g.stroke();
 g.lineCap='round';for(const e of ED){const m=P(inr(seg(e,.5),h,k),yaw,o)[2]>0;g.globalAlpha=a*cl((1-k)*1.6)*(m?.95:.3);g.strokeStyle='#fff';g.lineWidth=m?8:5;g.beginPath();for(let i=0;i<=12;i++){const p=P(inr(seg(e,i/12),h,k),yaw,o);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke()}
 g.globalAlpha=.9*a*cl(k*1.6-.6);g.strokeStyle='#fff';g.lineWidth=R*.075;g.beginPath();g.arc(c[0],c[1],R*.68,PI*1.08,PI*1.36);g.stroke();g.restore()}
const OO={x:CX,y:760,s:265};
const blob=k=>q=>(1+k*(.26*Math.cos(3*q+.5)+.16*Math.cos(5*q+2)+.12*Math.cos(2*q)))/Math.sqrt(1+k*k*.0538);
const per=f=>{let s=0,a=[f(0),0];for(let i=1;i<=180;i++){const q=i/90*PI,b=[f(q)*Math.cos(q),f(q)*Math.sin(q)];s+=Math.hypot(b[0]-a[0],b[1]-a[1]);a=b}return s/(2*PI)};
const S=[
(t,d)=>{deep();drift(t,5);const x=235,y=820,w=95,h=235,q=[[x-w,y-h+45],[x+w,y-h-45],[x+w,y+h-45],[x-w,y+h+45]];
 const b=ss((t+.35)/1.15),f=pr(t,.8,.75),off=t>.8;
 // breath
 g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=10;g.lineCap='round';if(!off)for(let i=0;i<4;i++){const u=((t*2.2+i*.27)%1);g.globalAlpha=(1-u);g.beginPath();g.moveTo(20+u*90,y-120+i*80);g.lineTo(85+u*90,y-120+i*80);g.stroke()}g.globalAlpha=1;
 g.strokeStyle=C.ink;g.lineWidth=44;g.beginPath();g.moveTo(x,y+h);g.lineTo(x-28,y+h+235);g.stroke();g.strokeStyle=C.red;g.lineWidth=28;g.stroke();
 const fr=()=>{g.lineJoin='round';g.beginPath();q.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.strokeStyle=C.ink;g.lineWidth=46;g.stroke();g.strokeStyle=C.red;g.lineWidth=28;g.stroke()};
 g.beginPath();q.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle='rgba(200,235,255,.28)';g.fill();fr();
 if(!off){const L=mix(120,520,b);const G=g.createLinearGradient(x,y-h,x+L,y+h);RIM.forEach((c,i)=>G.addColorStop(i/5,c));g.beginPath();g.moveTo(x+w,y-h-45);g.bezierCurveTo(x+w+L*.75,y-h-70*b,x+w+L*.85,y+h+60*b,x-w*.3,y+h+10);g.lineTo(...q[3]);g.lineTo(...q[0]);g.closePath();g.fillStyle='rgba(215,235,255,.26)';g.fill();g.beginPath();g.moveTo(x+w,y-h-45);g.bezierCurveTo(x+w+L*.75,y-h-70*b,x+w+L*.85,y+h+60*b,x-w*.3,y+h+10);g.strokeStyle=G;g.lineWidth=13;g.stroke()}
 else{const n=mix(3.6,2,f),wb=wob(t-.8,.16);bub(mix(490,690,pr(t,.8,1.1)),mix(815,740,pr(t,.8,1.6))+10*Math.sin(t*2),245,a=>sq(n)(a)*wb(a),t*.5)}
 tag('SQUARE WAND',320,350,56,C.red,'#fff',back((t+.1)/.3));if(t>1.5)tag('ROUND BUBBLE',690,1110,56,C.grn,'#fff',back((t-1.5)/.3))},
(t,d)=>{deep();const p=1-.035*Math.sin(t*7);const R=250*p;bub(CX,CY,R,undefined,t*.5);lines(CX,CY,262,8,C.red,t,1);
 tag('SKIN PULLS IN',CX,300,66,C.red,'#fff',back((t-.9)/.3))},
(t,d)=>{deep();const R=300*(1+.03*Math.sin(t*7));bub(CX,CY,R,undefined,t*.5+1);for(let i=0;i<26;i++){const a=i*2.4,b=i*1.7+1,u=t*(1.6+i%4*.3)+i;let x=Math.sin(u*1.3+a)*.62,y=Math.cos(u+b)*.62;g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(CX+x*R,CY+y*R,11,0,7);g.fill()}lines(CX,CY,300,8,C.yel,t,0);tag('AIR PUSHES OUT',CX,300,66,C.yel,C.ink,back((t-.5)/.3))},
(t,d)=>{deep();const k=1-pr(t,.5,1.9),f=q=>blob(k)(q)*(1+.03*k*Math.sin(t*9+q*4));bub(CX,690,265,f,t*.4);const z=per(blob(k)),m=per(blob(1));txt('SKIN USED',140,1095,50,'#fff','left');rr(140,1140,800,84,42);g.fillStyle='rgba(16,36,59,.45)';g.fill();rr(140,1140,800*z/m,84,42);g.fillStyle=k>.02?C.red:C.grn;g.fill();if(t>2.45)tag('SMALLEST',CX,320,72,C.grn,'#fff',back((t-2.45)/.3))},
(t,d)=>{deep();const R=165,o={x:785,y:635,s:1};bub(295,635+8*Math.sin(t*2),R*back(t/.3),undefined,t*.5);const h=R*1.612/2,k=back((t-1.1)/.3);if(k>.02){g.save();g.translate(o.x,o.y);g.scale(k,k);cubeb(.55+.25*Math.sin(t*.8),{x:0,y:0,s:h},[1,1,1],0);g.restore()}
 if(t>.35)tag('SAME AIR INSIDE',CX,285,56,C.ink,'#fff',back((t-.35)/.3));
 skin(pr(t,.4,.7),620,140,900,C.grn,'BALL');if(t>1.3)skin(pr(t,1.3,.9),620*1.24,140,1015,C.red,'CUBE');if(t>2.2)tag('+24% SKIN',CX,1205,76,C.yel,C.ink,back((t-2.2)/.3))},
(t,d)=>{sky('#3a2570','#b07fd0');const lift=t<.75?ss(t/.75):1-pr(t,1.0,.8),y=mix(735,1010,lift),o={...OO,y,s:240},yaw=.5+t*.2;
 // soap bath
 const by=1030;const wet=t>.75;
 frame(yaw,o,false);if(wet)films(yaw,o,[.16,.16,.004],0,1);frame(yaw,o,true);
 g.fillStyle='rgba(120,205,235,.86)';rr(70,by,940,300,50);g.fill();g.fillStyle='#c9f2ff';g.beginPath();g.ellipse(CX,by+8,470,34,0,0,7);g.fill();for(let i=0;i<15;i++)bub(100+i*63,by+6+10*Math.sin(t*3+i*2),24+i%3*9,undefined,i,.95);g.strokeStyle=C.ink;g.lineWidth=14;g.beginPath();g.moveTo(70,by-10);g.lineTo(70,by+250);g.quadraticCurveTo(70,by+310,130,by+310);g.lineTo(950,by+310);g.quadraticCurveTo(1010,by+310,1010,by+250);g.lineTo(1010,by-10);g.stroke();
 if(t>1.55)tag('SQUARE BUBBLE?',CX,260,70,C.yel,C.ink,back((t-1.55)/.3))},
(t,d)=>{sky('#3a2570','#b07fd0');const yaw=.5+d*0+t*.22+.55,o={...OO},f=ss(t/.95),inn=t>.95,H=.44;
 if(!inn){frame(yaw,o,false);films(yaw,o,[.16,.16,.004],0,1);frame(yaw,o,true);cubeb(yaw,{...o,y:mix(210,o.y,f*f)},[H,H,H],1)}
 else{const u=t-.95,e=cl(u/.22),k=mix(1,.2,pr(t,1.7,1.0))+.09*Math.exp(-3*cl(u-1.2,0,9))*Math.sin(u*14)*(u>.8?1:0),h=[H,H,H];frame(yaw,o,false);films(yaw,o,h.map((v,i)=>mix([.16,.16,.004][i],v,e)),k,1);cubeb(yaw,o,h,cl(k));frame(yaw,o,true);}
 if(t>2.75)tag('CUBE BUBBLE',CX,1200,72,C.yel,C.ink,back((t-2.75)/.3))},
(t,d)=>{deep();cloud(200-t*20,340,.9,.5);cloud(900-t*25,1180,1.1,.5);drift(t,6);const y=mix(790,700,ss(t/d)),u=t-.45,k=u<0?.2:cl(1-.8*Math.exp(-3*u)*Math.cos(9*u),0,1.12);cubeb(.9+t*.35,{x:CX+18*Math.sin(t*1.5),y,s:225},[1,1,1],k);if(t>1.7)tag('BALL AGAIN',CX,1150,72,C.grn,'#fff',back((t-1.7)/.3))},
(t,d)=>{sky('#ff9f6b','#ffe0a8');for(let i=0;i<13;i++){const x=(i*389+130)%1080+26*Math.sin(t+i),y=1500-((t*(95+i%4*30)+i*197)%1500);bub(x,y,34+i%4*20,wob(((t+i*.4)%3),.08),i+t*.4,.9)}
 const p=t<2.2?1:mix(1,.8,back((t-2.2)/.5));bub(CX,740,285*back((t+.15)/.4)*p,wob(cl(t-2.2,0,9),t>2.2?.07:0),t*.5);if(t>2.4)tag('AS SMALL AS POSSIBLE',CX,1140,62,C.ink,'#fff',back((t-2.4)/.3))}];
