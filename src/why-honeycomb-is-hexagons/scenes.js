SHOW={'nineteen ninety-nine':'1999','two thousand':'2,000'};
const WAX='#ffc94d',WAX2='#f2a51f',DARK='#7a3f0c',S3=Math.sqrt(3);
const deep=()=>sky('#1c4f86','#7fc0e0'),warm=()=>sky('#7a3a10','#f0a030'),old=()=>sky('#d9b77d','#f3e3bf');
// cell outline: A = distance from centre to the middle of a wall; k 0 = circle, 1 = hexagon (point at the top)
const hx=q=>{const s=PI/3;let u=((q+s/2)%s+s)%s-s/2;return 1/Math.cos(u)};
function cp(x,y,A,k){g.beginPath();for(let i=0;i<72;i++){const q=i/72*2*PI+PI/6,r=A*mix(1,hx(q),k);i?g.lineTo(x+r*Math.cos(q),y+r*Math.sin(q)):g.moveTo(x+r*Math.cos(q),y+r*Math.sin(q))}g.closePath()}
// comb: cells {x,y,f:honey level,k:shape,s:scale}
function comb(cs,A,o={}){const w=o.w||A*.1;cs=cs.filter(c=>(c.s??1)>.02);const kk=c=>c.k??1,sc=c=>c.s??1;
 g.fillStyle=C.ink;for(const c of cs){cp(c.x,c.y,A*sc(c)+13,kk(c));g.fill()}
 // wax pads between three neighbours
 g.fillStyle=WAX;g.strokeStyle=C.ink;for(const a of cs){const n=(dx,dy)=>cs.find(c=>Math.hypot(c.x-a.x-dx,c.y-a.y-dy)<A*.2&&sc(c)>.97);const r=n(2*A,0),d=n(A,S3*A),l=n(-A,S3*A);for(const[p,q]of[[r,d],[d,l]])if(p&&q&&sc(a)>.97){g.beginPath();g.moveTo(a.x,a.y);g.lineTo(p.x,p.y);g.lineTo(q.x,q.y);g.closePath();g.fill()}}
 for(const c of cs){cp(c.x,c.y,A*sc(c)+1,kk(c));g.fillStyle=WAX;g.fill()}
 for(const c of cs){const R=(A-w)*sc(c);if(R<2)continue;g.save();cp(c.x,c.y,R,kk(c));const q=g.createLinearGradient(c.x,c.y-R,c.x,c.y+R);q.addColorStop(0,'#5a2c08');q.addColorStop(1,'#a85f16');g.fillStyle=q;g.fill();g.clip();
  if(c.f>0){const y=c.y+R*1.16-R*2.32*c.f;g.fillStyle='#ff9d0a';g.beginPath();g.moveTo(c.x-R*1.3,c.y+R*1.3);for(let i=0;i<=12;i++)g.lineTo(c.x-R*1.3+i/12*R*2.6,y+(c.f<.98?R*.05*Math.sin(i*1.1+(o.t||0)*6+c.x):0));g.lineTo(c.x+R*1.3,c.y+R*1.3);g.fill();g.fillStyle='rgba(255,240,170,.75)';g.beginPath();g.ellipse(c.x-R*.42,c.y-R*.45,R*.2,R*.1,-.7,0,7);if(c.f>.85)g.fill()}
  g.restore();cp(c.x,c.y,R,kk(c));g.strokeStyle=WAX2;g.lineWidth=Math.max(4,A*.045);g.stroke()}}
const grid=(cx,cy,A,rows)=>{const o=[];rows.forEach((n,j)=>{for(let i=0;i<n;i++)o.push({x:cx+(i-(n-1)/2)*2*A,y:cy+(j-(rows.length-1)/2)*S3*A})});return o};
function bee(x,y,s,t,o={}){g.save();g.translate(x,y);g.rotate(o.r||0);g.scale(o.flip?-s:s,s);g.lineJoin='round';g.lineCap='round';
 const fl=o.still?.25:.55+.45*Math.sin(t*55);
 g.strokeStyle=C.ink;g.lineWidth=9;for(let i=0;i<3;i++){const wg=o.walk?10*Math.sin(t*16+i*2):0;g.beginPath();g.moveTo(-15+i*32,48);g.lineTo(-22+i*34+wg,86);g.stroke()}
 g.beginPath();g.moveTo(-118,8);g.lineTo(-148,14);g.lineTo(-116,24);g.fillStyle=C.ink;g.fill();
 g.save();g.beginPath();g.ellipse(-20,10,105,62,0,0,7);g.fillStyle=C.yel;g.fill();g.clip();g.fillStyle=C.ink;for(const u of[-98,-48,2]){g.beginPath();g.ellipse(u,10,13,80,0,0,7);g.fill()}g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(-20,-28,80,14,0,0,7);g.fill();g.restore();
 g.lineWidth=9;g.beginPath();g.ellipse(-20,10,105,62,0,0,7);g.stroke();
 g.beginPath();g.moveTo(98,-42);g.quadraticCurveTo(110,-88,142,-92);g.moveTo(74,-44);g.quadraticCurveTo(80,-92,108,-104);g.stroke();g.fillStyle=C.ink;for(const p of[[142,-92],[108,-104]]){g.beginPath();g.arc(...p,9,0,7);g.fill()}
 g.beginPath();g.arc(85,0,50,0,7);g.fillStyle='#ffdf6b';g.fill();g.stroke();g.fillStyle=C.ink;g.beginPath();g.arc(102,-8,11,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(106,-12,4,0,7);g.fill();g.lineWidth=6;g.beginPath();g.arc(100,12,14,.2,1.7);g.stroke();
 for(const[a,q]of[[-.5,.75],[-.15,.95]]){g.save();g.translate(-5,-42);g.rotate(a-.25+fl*.45);g.beginPath();g.ellipse(-18,-68,34,72,0,0,7);g.globalAlpha=q;g.fillStyle='#e4f6ff';g.fill();g.globalAlpha=1;g.lineWidth=7;g.stroke();g.restore()}
 g.restore()}
function cross(x,y,q){if(q<=0)return;g.save();g.translate(x,y);g.scale(q,q);g.rotate(.1);g.beginPath();g.arc(0,0,105,0,7);g.fillStyle=C.red;g.fill();g.lineWidth=12;g.strokeStyle='#fff';g.stroke();g.lineWidth=30;g.lineCap='round';g.beginPath();g.moveTo(-42,-42);g.lineTo(42,42);g.moveTo(42,-42);g.lineTo(-42,42);g.stroke();g.restore()}
function poly(x,y,pts,fill,st,w){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(x+p[0],y+p[1]):g.moveTo(x+p[0],y+p[1]));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(w){g.lineJoin='round';g.lineWidth=w;g.strokeStyle=st;g.stroke()}}
const reg=(n,area,rot)=>{const R=Math.sqrt(2*area/(n*Math.sin(2*PI/n)));return[...Array(n)].map((_,i)=>[R*Math.cos(rot+i*2*PI/n),R*Math.sin(rot+i*2*PI/n)])};
function bar(y,k,l,col,n){const w=Math.max(70,l*k);rr(140,y,w,78,39);g.fillStyle=col;g.fill();if(k>.6)txt(n,180,y+42,42,'#fff','left')}
// tiled panel: kind 3 or 4, every cell has the same area
function panel(x,y,w,h,kind,t){g.save();rr(x,y,w,h,40);g.save();g.clip();g.fillStyle='#a85f16';g.fillRect(x,y,w,h);const ar=12100;g.lineJoin='round';
 const cells=[];if(kind===4){const a=Math.sqrt(ar);for(let j=0;j<6;j++)for(let i=0;i<5;i++)cells.push([x+w/2+(i-2)*a,y+h/2+(j-2.5)*a,[[-a/2,-a/2],[a/2,-a/2],[a/2,a/2],[-a/2,a/2]]])}
 else{const a=Math.sqrt(ar*4/S3),b=a*S3/2;for(let j=0;j<5;j++)for(let i=0;i<9;i++){const up=(i+j)%2===0,cx=x+w/2+(i-4)*a/2,cy=y+h/2+(j-2)*b;cells.push([cx,cy,up?[[-a/2,b/2],[a/2,b/2],[0,-b/2]]:[[-a/2,-b/2],[a/2,-b/2],[0,b/2]]])}}
 cells.forEach(([cx,cy,p],i)=>{const q=back((t-((cx-x)+(cy-y))/1500)/.3);if(q>0)poly(cx,cy,p.map(v=>[v[0]*q,v[1]*q]),(i*7)%5<2?'#e88a12':'#f59d1c',WAX,17)});
 g.restore();rr(x,y,w,h,40);g.lineWidth=13;g.strokeStyle=C.ink;g.stroke();g.restore()}
const S=[
(t,d)=>{deep();cloud(170-t*25,300,.8,.8);cloud(930-t*30,1190,1,.8);const cs=grid(CX,750,136,[2,3,2]);cs.forEach((c,i)=>{c.k=1-back((t-1.6-i*.05)/.35);c.s=back((t+.2-i*.03)/.35);c.f=0});comb(cs,136);
 bee(mix(-150,840,ss(t/.8)),440+14*Math.sin(t*6),1,t,{r:-.08});
 if(t<1.7)cross(CX,750,back((t-.95)/.25)*(1-pr(t,1.5,.18)));if(t>1.9)tag('ROUND FIRST',CX,1235,72,C.grn,'#fff',back((t-1.9)/.3))},
(t,d)=>{warm();const k=pr(t,.7,1.8),x=290,y=760;
 // honey jar draining
 g.save();rr(x-165,y-230,330,480,56);g.fillStyle='rgba(255,248,232,.35)';g.fill();g.clip();const top=mix(y-190,y+205,k);g.fillStyle='#ff9d0a';g.beginPath();g.moveTo(x-170,y+260);for(let i=0;i<=16;i++)g.lineTo(x-170+i*21.5,top+8*Math.sin(i*.8+t*8));g.lineTo(x+175,y+260);g.fill();g.fillStyle='rgba(255,240,170,.55)';rr(x-130,y-160,26,330,13);g.fill();g.restore();
 rr(x-165,y-230,330,480,56);g.lineWidth=14;g.strokeStyle=C.ink;g.stroke();rr(x-150,y-300,300,84,22);g.fillStyle=C.red;g.fill();g.stroke();
 // drops fly to the bee
 for(let i=0;i<7;i++){const u=(t-.6-i*.26)/.5;if(u>0&&u<1){g.fillStyle='#ff9d0a';g.strokeStyle=C.ink;g.lineWidth=7;g.beginPath();g.arc(mix(x+60,640,u),mix(y-310,540,u)-190*4*u*(1-u)*.6,24*(1-u*.4),0,7);g.fill();g.stroke()}}
 bee(735,560+12*Math.sin(t*6),1.15,t,{flip:1});
 // small wax flakes
 const n=Math.floor(cl((t-1.2)/1.3)*5);for(let i=0;i<5;i++){const q=cl((t-1.25-i*.24)/.28);if(q>0){g.save();g.translate(765+(i%2?14:-10),mix(660,985-i*24,q*q));g.rotate((1-q)*2);rr(-62,-13,124,26,12);g.fillStyle='#fff0b8';g.fill();g.lineWidth=7;g.strokeStyle=C.ink;g.stroke();g.restore()}}
 tag('LOTS OF HONEY',290,1110,46,C.red,'#fff',back((t-.4)/.3));tag('A BIT OF WAX',775,1110,46,C.ink,'#fff',back((t-2.3)/.3));arrow(490,800,0,120*cl((t-1)*4)+1e-3+70,'#fff',34)},
(t,d)=>{deep();const ar=42000,P=[[300,560],[780,560],[300,960],[780,960]];P.forEach(([x,y],i)=>{const q=back((t-.05-i*.25)/.3)*(1+.03*Math.sin(t*7+i));if(q<=0)return;g.save();g.translate(x,y+10*Math.sin(t*3+i*1.6));g.scale(q,q);g.rotate(.05*Math.sin(t*4+i));if(!i){g.beginPath();g.arc(0,0,Math.sqrt(ar/PI),0,7);g.fillStyle='#ff9d0a';g.fill();g.lineWidth=48;g.strokeStyle=C.ink;g.stroke();g.lineWidth=26;g.strokeStyle=WAX;g.stroke()}else{const n=[0,3,4,6][i],p=reg(n,ar,n===4?PI/4:n===3?-PI/2:PI/6);const yy=n===3?44:0;poly(0,yy,p,'#ff9d0a',C.ink,48);poly(0,yy,p,null,WAX,26)}g.restore()});
 tag('SAME SPACE INSIDE',CX,300,56,C.ink,'#fff',back((t-.9)/.3));txt('?',CX,760,190*Math.max(0,back((t-1.1)/.3)),C.yel)},
(t,d)=>{deep();const A=120,cs=grid(CX,CY,A,[3,4,3,4]).map(c=>c);
 const q=(i)=>back((t+.1-i*.035)/.3);const on=cl((t-.6)*4),pu=.8+.2*Math.sin(t*12);
 g.fillStyle=mix(0,1,on)>0?`rgba(240,67,47,${on*pu})`:'rgba(0,0,0,0)';for(const a of cs)for(const[s1,s2]of[[[2*A,0],[A,S3*A]],[[A,S3*A],[-A,S3*A]]]){const f=v=>cs.find(c=>Math.hypot(c.x-a.x-v[0],c.y-a.y-v[1])<9);const b=f(s1),c=f(s2);if(b&&c){g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.lineTo(c.x,c.y);g.fill()}}
 cs.forEach((c,i)=>{const r=(A-13)*Math.max(0,q(i));if(r<2)return;g.beginPath();g.arc(c.x,c.y,r,0,7);g.fillStyle='#ff9d0a';g.fill();g.lineWidth=26;g.strokeStyle=C.ink;g.stroke();g.lineWidth=16;g.strokeStyle=WAX;g.stroke();g.fillStyle='rgba(255,240,170,.7)';g.beginPath();g.ellipse(c.x-r*.42,c.y-r*.45,r*.2,r*.1,-.7,0,7);g.fill()});
 tag('WASTED GAPS',CX,255,72,C.red,'#fff',back((t-.7)/.3))},
(t,d)=>{deep();panel(80,430,435,560,3,t);panel(565,430,435,560,4,t-.6);tag('SAME-SIZE CELLS',CX,310,52,C.ink,'#fff',back((t-.3)/.3));tag('+22% WALL',298,1110,60,C.red,'#fff',back((t-1.8)/.3));tag('+7% WALL',783,1110,60,C.red,'#fff',back((t-2.1)/.3))},
(t,d)=>{deep();const A=82,cs=grid(CX,605,A,[4,5,4]);cs.forEach((c,i)=>{const k=ss((t+.1-i*.045)/.45),a=i*2.4;c.x=mix(c.x+900*Math.cos(a),c.x,k);c.y=mix(c.y+900*Math.sin(a),c.y,k);c.f=.99});comb(cs,A,{t});
 tag('NO GAPS',CX,265,68,C.ink,'#fff',back((t-.9)/.3));
 bar(860,pr(t,.9,.6),800,C.red,'TRIANGLE');bar(960,pr(t,1.05,.6),800*1.0746/1.2247,C.red,'SQUARE');bar(1060,pr(t,1.2,.6),800/1.2247,C.grn,'HEXAGON');if(t>1.9)tag('LEAST WALL',CX,1220,64,C.yel,C.ink,back((t-1.9)/.3))},
(t,d)=>{const T=2.45;if(t<T+.2){old();
  const o=ss(t/.6),w=mix(60,350,o);g.fillStyle='#fff3d2';g.strokeStyle='#4a3620';g.lineWidth=12;g.fillRect(CX-w,470,2*w,600);g.strokeRect(CX-w,470,2*w,600);for(const s of[-1,1]){rr(CX+s*w-34,435,68,670,30);g.fillStyle='#c79a5c';g.fill();g.stroke()}
  g.save();g.beginPath();g.rect(CX-w+34,470,2*w-68,600);g.clip();const A=88,cs=grid(CX,745,A,[2,3,2]);const u=cl((t-.5)/1.5)*7;let end=null;g.lineCap='round';g.lineJoin='round';cs.forEach((c,i)=>{const f=cl(u-i);if(f<=0)return;g.beginPath();for(let j=0;j<=6*f+1e-6||j===0;j++){const a=PI/6+j*PI/3,r=A*2/S3;const p=[c.x+r*Math.cos(a),c.y+r*Math.sin(a)];j?g.lineTo(...p):g.moveTo(...p);end=p}const j=6*f,j0=Math.floor(j),fr=j-j0,r=A*2/S3,a=PI/6+j0*PI/3;if(fr>0){end=[c.x+r*mix(Math.cos(a),Math.cos(a+PI/3),fr),c.y+r*mix(Math.sin(a),Math.sin(a+PI/3),fr)];g.lineTo(...end)}g.lineWidth=11;g.strokeStyle='#4a3620';g.stroke()});g.restore();
  if(end&&u<7){g.save();g.translate(...end);g.rotate(.5);g.fillStyle='#fff';g.strokeStyle='#4a3620';g.lineWidth=8;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-46,-130,0,-270);g.quadraticCurveTo(56,-130,0,0);g.fill();g.stroke();g.beginPath();g.moveTo(0,0);g.lineTo(0,-220);g.stroke();g.restore()}
  tag('A SMART GUESS',CX,1190,60,'#4a3620','#fff',back((t-1.5)/.3));txt('2,000 YEARS AGO',CX,310,92*Math.max(0,back((t-.2)/.35)),'#4a3620')}
 if(t>T-.2){const p=pr(t,T-.2,.4);g.save();g.translate(W*(1-p),0);g.beginPath();g.rect(0,0,W,H);g.clip();sky('#4b6f8f','#a9cbdc');rr(90,430,900,650,24);g.fillStyle='#8a5a2c';g.fill();rr(122,462,836,586,12);g.fillStyle='#1f5a46';g.fill();
  const u=t-T;g.strokeStyle='#eaf6ee';g.lineWidth=9;g.lineJoin='round';grid(345,755,60,[2,3,2]).forEach((c,i)=>{if(u>.15+i*.07){cp(c.x,c.y,60,1);g.stroke()}});
  g.lineCap='round';for(let i=0;i<5;i++){const L=[320,250,300,210,270][i]*pr(u,.4+i*.18,.3);if(L>1){g.lineWidth=12;g.globalAlpha=.8;g.beginPath();g.moveTo(600,570+i*62);for(let q=8;q<L;q+=8)g.lineTo(600+q,570+i*62+7*Math.sin(q*.16+i*2));g.stroke();g.globalAlpha=1}}
  if(u>1.45){const q=back((u-1.45)/.3);g.save();g.translate(770,930);g.scale(q,q);g.beginPath();g.arc(0,0,88,0,7);g.fillStyle=C.grn;g.fill();g.lineWidth=11;g.strokeStyle='#fff';g.stroke();g.lineWidth=26;g.beginPath();g.moveTo(-38,2);g.lineTo(-8,34);g.lineTo(42,-30);g.stroke();g.restore()}
  txt('1999',CX,310,170*Math.max(0,back((u-.9)/.35)),'#fff');tag('PROVED',CX,1190,68,C.grn,'#fff',back((u-1.45)/.3));g.restore()}},
(t,d)=>{warm();const A=146,cs=grid(CX,810,A,[2,3,2]),k=pr(t,2.7,1.35);cs.forEach((c,i)=>{c.k=k;c.f=0});comb(cs,A,{w:16});
 // warm glow where three walls meet
 const gl=cl((t-1.4)*2)*(1-pr(t,3.9,.5));if(gl>0)for(let i=0;i<6;i++){const a=PI/6+i*PI/3,r=A*2/S3;glow(CX+r*Math.cos(a),810+r*Math.sin(a),75+12*Math.sin(t*9+i),.85*gl)}
 if(t>2.7&&t<4.1){const a=cl((t-2.7)*4)*(1-pr(t,3.8,.3));g.save();g.globalAlpha=a;for(let i=0;i<6;i++){const q=PI/6+i*PI/3,r=62+34*k;arrow(CX+r*.3*Math.cos(q),810+r*.3*Math.sin(q),q,95+15*Math.sin(t*10),'#fff',22)}g.restore()}
 const b1=ss(t/1.4);bee(mix(-160,250,b1),mix(560,470,b1)+6*Math.sin(t*5),.85,t,{walk:1});bee(mix(1240,845,b1),mix(900,1085,b1)+6*Math.sin(t*5+2),.85,t,{flip:1,walk:1});
 if(t<1.5)tag('ROUND CELLS',CX,275,64,C.ink,'#fff',back((t-.2)/.3)*(1-pr(t,1.3,.18)));else if(t<3.95)tag('WARM WAX',CX,275,68,C.red,'#fff',back((t-1.5)/.3));else tag('HEXAGONS!',CX,275,76,C.grn,'#fff',back((t-3.95)/.3))},
(t,d)=>{deep();const z=1+.03*t,A=106;g.save();g.translate(CX,CY);g.scale(z,z);g.translate(-CX,-CY);const cs=grid(CX,735,A,[3,4,3,4]);cs.forEach((c,i)=>{c.f=.99*ss((t+.1-((c.x-150)/800*.5+(1200-c.y)/800*.5))/.55)});comb(cs,A,{t});g.restore();bee(mix(-150,800,ss(t/1.3)),370+16*Math.sin(t*6),1.05,t,{r:-.06});tag('LESS WAX',CX,1240,78,C.yel,C.ink,back((t-1.3)/.3))}];
