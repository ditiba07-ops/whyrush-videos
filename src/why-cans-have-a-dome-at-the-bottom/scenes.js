SHOW={};
const TEAL='#12a5a0',TEAL2='#0b6f75',LIQ='#ffb13b';
// profile pieces. origin = bottom rim level, centre. b>0: bottom pushed in (dome), b<0: bulged out. cr = crush 0..1
const wallX=(w,h,y,cr)=>{const u=cl((-y-h*.1)/(h*.8));return w/2-cr*w*.33*Math.pow(Math.sin(PI*u),1.3)+cr*w*.035*Math.sin(u*38)};
function side(w,h,cr,sg,down){const n=34,Y0=-h+w*.15,Y1=-w*.17;for(let i=0;i<=n;i++){const k=down?i/n:1-i/n,y=mix(Y0,Y1,k);g.lineTo(sg*wallX(w,h,y,cr),y)}}
function bottom(w,b){g.quadraticCurveTo(0,-2*b,-w*.39,0)}
function canPath(w,h,b,cr=0){g.beginPath();g.moveTo(-w*.41,-h);g.lineTo(w*.41,-h);side(w,h,cr,1,true);g.quadraticCurveTo(w*.5,-w*.07,w*.39,0);bottom(w,b);g.quadraticCurveTo(-w*.5,-w*.07,-w*.5,-w*.17);side(w,h,cr,-1,false);g.closePath()}
function lid(w,h,open=0){rr(-w*.44,-h-w*.035,w*.88,w*.07,w*.03);g.fillStyle='#e9eef0';g.fill();g.lineWidth=Math.max(4,w*.02);g.strokeStyle=C.ink;g.stroke();if(!open){rr(-w*.13,-h-w*.075,w*.24,w*.04,w*.015);g.fillStyle='#aebbc1';g.fill();g.stroke()}else{g.save();g.translate(w*.05,-h-w*.05);g.rotate(-.9);rr(0,-w*.02,w*.24,w*.04,w*.015);g.fillStyle='#aebbc1';g.fill();g.stroke();g.restore()}}
// painted outside of the can
function can(x,y,w,h,o={}){g.save();g.translate(x,y);g.rotate(o.rot||0);const b=o.b??0,cr=o.cr||0;canPath(w,h,Math.min(b,0),cr);g.save();g.clip();let q=g.createLinearGradient(-w/2,0,w/2,0);q.addColorStop(0,'#9fb0b8');q.addColorStop(.3,'#fff');q.addColorStop(1,'#8b9da6');g.fillStyle=q;g.fillRect(-w,-h-50,2*w,h+w);
 g.fillStyle=o.col||TEAL;g.fillRect(-w,-h+w*.17,2*w,h-w*.36);g.fillStyle=C.yel;g.beginPath();g.moveTo(-w,-h*.36);g.quadraticCurveTo(-w*.1,-h*.66,w,-h*.5);g.lineTo(w,-h*.36);g.quadraticCurveTo(0,-h*.5,-w,-h*.2);g.fill();
 g.fillStyle='#fff';for(const[a,c,r]of[[-.22,.74,.07],[.05,.8,.045],[.22,.7,.06],[-.02,.68,.03],[.2,.27,.05],[-.05,.2,.035]]){g.beginPath();g.arc(a*w,-c*h,r*w,0,7);g.fill()}
 q=g.createLinearGradient(-w/2,0,w/2,0);q.addColorStop(0,'rgba(0,30,50,.38)');q.addColorStop(.2,'rgba(255,255,255,.35)');q.addColorStop(.34,'rgba(255,255,255,0)');q.addColorStop(.65,'rgba(0,30,50,0)');q.addColorStop(1,'rgba(0,30,50,.45)');g.fillStyle=q;g.fillRect(-w,-h-50,2*w,h+w);
 if(cr>0){g.strokeStyle=`rgba(5,50,60,${.6*cr})`;g.lineWidth=7;for(let i=0;i<7;i++){const yy=-h*(.22+i*.095);g.beginPath();g.moveTo(-w*.5,yy);g.lineTo(-w*.12,yy+(i%2?26:-20));g.lineTo(w*.1,yy+(i%2?-14:22));g.lineTo(w*.5,yy);g.stroke()}}
 g.restore();canPath(w,h,Math.min(b,0),cr);g.lineWidth=Math.max(5,w*.03);g.lineJoin='round';g.strokeStyle=C.ink;g.stroke();lid(w,h,o.open);g.restore()}
// cut open can: liquid, bubbles, thin metal wall
function cut(x,y,w,h,b,t,o={}){g.save();g.translate(x,y);g.rotate(o.rot||0);canPath(w,h,b);g.fillStyle='rgba(255,255,255,.55)';g.fill();g.save();g.clip();
 const ly=-h*.84,rot=-(o.rot||0);g.fillStyle=LIQ;g.beginPath();g.moveTo(-w,w);for(let i=-20;i<=20;i++){const X=i/20*w;g.lineTo(X,ly+Math.tan(rot)*X+w*.012*Math.sin(X*.03+t*5))}g.lineTo(w,w);g.fill();
 g.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<26;i++){const k=(t*(.35+i%4*.08)+Math.abs(Math.sin(i*12.9898)*43.7585))%1,X=((i*.618)%1-.5)*w*.86+8*Math.sin(t*5+i);g.beginPath();g.arc(X,mix(-w*.02-Math.max(0,b),ly,k),w*(.012+i%3*.007),0,7);g.fill()}g.restore();
 canPath(w,h,b);g.lineJoin='round';g.lineWidth=w*.065;g.strokeStyle=C.ink;g.stroke();g.lineWidth=w*.033;g.strokeStyle='#e6edf0';g.stroke();lid(w,h);g.restore()}
function table(y,c='#c98a52',c2='#dca066'){g.fillStyle=c;g.fillRect(0,y,W,H);g.fillStyle=c2;g.fillRect(0,y,W,16)}
function shadow(x,y,r){g.fillStyle='rgba(16,36,59,.25)';g.beginPath();g.ellipse(x,y,r,r*.1,0,0,7);g.fill()}
function tire(x,y,R,rot){g.save();g.translate(x,y);g.rotate(rot);g.fillStyle='#27313d';for(let i=0;i<28;i++){g.save();g.rotate(i*PI/14);g.fillRect(-R*.07,-R*1.05,R*.14,R*.2);g.restore()}g.beginPath();g.arc(0,0,R,0,7);g.fill();g.lineWidth=R*.03;g.strokeStyle='#4c5a68';g.beginPath();g.arc(0,0,R*.82,0,7);g.stroke();g.fillStyle='#d4dce0';g.beginPath();g.arc(0,0,R*.62,0,7);g.fill();g.fillStyle='#55636f';for(let i=0;i<5;i++){g.save();g.rotate(i*PI*.4);g.beginPath();g.moveTo(-R*.05,-R*.2);g.lineTo(-R*.2,-R*.53);g.quadraticCurveTo(0,-R*.6,R*.2,-R*.53);g.lineTo(R*.05,-R*.2);g.fill();g.restore()}g.fillStyle=C.ink;g.beginPath();g.arc(0,0,R*.09,0,7);g.fill();g.restore()}
function gauge(x,y,R,v,c){g.save();g.translate(x,y);g.beginPath();g.arc(0,0,R,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=14;g.strokeStyle=C.ink;g.stroke();const A=k=>PI*.75+PI*1.5*k;g.lineWidth=22;g.strokeStyle='#dbe3e8';g.beginPath();g.arc(0,0,R*.73,A(0),A(1));g.stroke();g.strokeStyle=c;g.beginPath();g.arc(0,0,R*.73,A(0),A(Math.max(.001,v)));g.stroke();g.rotate(A(v));g.fillStyle=C.ink;g.beginPath();g.moveTo(-14,-9);g.lineTo(R*.62,0);g.lineTo(-14,9);g.fill();g.beginPath();g.arc(0,0,15,0,7);g.fill();g.restore()}
// dome close-up, shared by scenes 4 and 5: curve from (DL,DY) to (DR,DY), peak lifted
const DL=190,DR=890,DY=1010,DP=270;
const dp=(k,p=DP)=>[mix(DL,DR,k),DY-4*p*k*(1-k)];
function domeLine(p,lw,c,a=0,b=1){g.beginPath();for(let i=0;i<=40;i++){const q=dp(mix(a,b,i/40),p);i?g.lineTo(...q):g.moveTo(...q)}g.lineWidth=lw;g.strokeStyle=c;g.stroke()}
function domeClose(t,p){g.fillStyle='#e8f4f7';g.fillRect(0,0,W,H);
 g.beginPath();g.moveTo(70,-10);g.lineTo(70,760);g.quadraticCurveTo(70,900,DL-45,DY+10);g.lineTo(DL,DY);for(let i=0;i<=40;i++)g.lineTo(...dp(i/40,p));g.lineTo(DR+45,DY+10);g.quadraticCurveTo(1010,900,1010,760);g.lineTo(1010,-10);g.closePath();g.fillStyle=LIQ;g.fill();g.save();g.clip();g.fillStyle='rgba(255,255,255,.65)';for(let i=0;i<30;i++){const X=(i*.618)%1*900+90;g.beginPath();g.arc(X+8*Math.sin(t*4+i),980-((t*(150+i%4*40)+i*97)%1000),8+i%3*6,0,7);g.fill()}g.restore();
 const wall=()=>{g.beginPath();g.moveTo(70,-10);g.lineTo(70,760);g.quadraticCurveTo(70,900,DL-52,DY+4);g.quadraticCurveTo(DL-26,DY+46,DL,DY);for(let i=1;i<=40;i++)g.lineTo(...dp(i/40,p));g.quadraticCurveTo(DR+26,DY+46,DR+52,DY+4);g.quadraticCurveTo(1010,900,1010,760);g.lineTo(1010,-10)};g.lineJoin='round';wall();g.lineWidth=46;g.strokeStyle=C.ink;g.stroke();wall();g.lineWidth=26;g.strokeStyle='#dfe7ea';g.stroke();
 table(DY+50,'#8a6a4c','#a78462')}
function damView(t){ // seen from above: lake pushes down the screen on the arch
 g.fillStyle='#7fb069';g.fillRect(0,0,W,H);g.beginPath();g.moveTo(150,-10);g.quadraticCurveTo(40,420,DL-30,DY);for(let i=0;i<=40;i++)g.lineTo(...dp(i/40));g.lineTo(DR+30,DY);g.quadraticCurveTo(1050,420,930,-10);g.closePath();g.fillStyle='#2f8fd0';g.fill();g.save();g.clip();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=8;g.lineCap='round';for(let i=0;i<16;i++){const X=170+(i*.618)%1*700,Y=((i*83+t*45)%950);g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+28,Y-16,X+56,Y);g.quadraticCurveTo(X+84,Y+16,X+112,Y);g.stroke()}g.restore();
 // dry canyon and small river below the dam
 g.beginPath();g.moveTo(DL,DY);for(let i=1;i<=40;i++)g.lineTo(...dp(i/40));g.quadraticCurveTo(800,1250,760,1930);g.lineTo(330,1930);g.quadraticCurveTo(290,1250,DL,DY);g.fillStyle='#c9ad7f';g.fill();g.strokeStyle='#5bb4e0';g.lineWidth=60;g.beginPath();g.moveTo(540,770);g.quadraticCurveTo(590+8*Math.sin(t),1050,530,1300);g.quadraticCurveTo(500,1600,560,1930);g.stroke();
 for(const[x,y]of[[95,1130],[60,960],[985,1120],[1030,930],[110,1290],[960,1290],[1040,1230],[45,700],[1045,640]]){g.fillStyle='#3f7d48';g.beginPath();g.arc(x,y,42,0,7);g.fill();g.fillStyle='#5a9b5b';g.beginPath();g.arc(x-9,y-11,26,0,7);g.fill()}
 g.lineCap='round';domeLine(DP,78,C.ink);domeLine(DP,58,'#d9d6cc');domeLine(DP,8,'#a5a195');g.lineCap='butt'}
function pad(x,y,dir){g.save();g.translate(x,y);g.scale(dir,1);g.fillStyle='#7d8b96';g.fillRect(-420,-32,330,64);g.strokeStyle=C.ink;g.lineWidth=9;g.strokeRect(-420,-32,330,64);rr(-95,-125,95,250,26);g.fillStyle='#ff8a2b';g.fill();g.stroke();g.restore()}
const S=[
// 0 can against car tyre
(t,d)=>{sky();cloud(200-t*25,330,.8);cloud(900-t*30,430,1);table(930);shadow(285,938,170);shadow(790,938,150);tire(285,742,186*back((t+.18)/.3),-.5+.5*pr(t,0,.6));const k=back((t-.1)/.35);if(k>.03){g.save();g.translate(790,930);g.scale(k,k);can(0,0,280,530);g.restore()}
 const j=Math.sin(t*40)*.006;gauge(285,1070,110,.32*pr(t,.8,.7)+j,C.ink);gauge(790,1070,110,.9*pr(t,.8,1.5)+j*1.5,C.red);
 tag('CAR TIRE',285,480,46,C.ink,'#fff',back((t-.35)/.3));tag('DRINK CAN',790,320,46,C.ink,'#fff',back((t-.5)/.3));tag('~32 PSI',285,1238,50,'#fff',C.ink,back((t-1.5)/.3));tag('90+ PSI',790,1238,54,C.red,'#fff',back((t-2.2)/.3));if(t>1.6)txt('2.2 BAR',285,1322,42,'#fff');if(t>2.3)txt('6+ BAR',790,1322,42,'#fff')},
// 1 wall and paper under a lens
(t,d)=>{sky('#ffd9a0','#fff3dc');table(1180);shadow(250,1188,200);can(250,1180,330,640);const k=back(t/.35),cx=700,cy=690,R=300;g.strokeStyle=C.ink;g.lineWidth=10;g.setLineDash([22,16]);g.beginPath();g.moveTo(415,870);g.lineTo(cx-R*.9,cy+80);g.stroke();g.setLineDash([]);g.beginPath();g.arc(415,870,26,0,7);g.stroke();
 if(k>.05){g.save();g.translate(cx,cy);g.scale(k,k);g.beginPath();g.arc(0,0,R,0,7);g.fillStyle='#fff';g.fill();g.save();g.clip();g.fillStyle='#fde9c9';g.fillRect(-R,-R,2*R,2*R);g.fillStyle=LIQ;g.fillRect(-R,-R,R-148,2*R);
  const T=56;let q=g.createLinearGradient(-148,0,-148+T,0);q.addColorStop(0,'#8fa3ad');q.addColorStop(.5,'#f4f8fa');q.addColorStop(1,'#a6b6be');g.fillStyle=q;g.fillRect(-148,-R,T,2*R);g.fillStyle=TEAL;g.fillRect(-148+T-9,-R,9,2*R);g.strokeStyle=C.ink;g.lineWidth=7;g.strokeRect(-148,-R-20,T,2*R+40);
  const dy=mix(-620,0,pr(t,.55,.6));g.save();g.translate(92,dy);const wv=y=>11*Math.sin(y*.012+t*5);g.beginPath();for(let y=-R-10;y<=R+10;y+=20)g.lineTo(wv(y),y);for(let y=R+10;y>=-R-10;y-=20)g.lineTo(T+wv(y),y);g.closePath();g.fillStyle='#fff';g.fill();g.stroke();g.strokeStyle='#cfc8b8';g.lineWidth=3;for(let i=0;i<16;i++){const y=-R+i*40;g.beginPath();g.moveTo(10+wv(y),y);g.lineTo(T-12+wv(y+14),y+14);g.stroke()}g.restore();
  g.restore();g.beginPath();g.arc(0,0,R,0,7);g.strokeStyle=C.ink;g.lineWidth=34;g.stroke();g.strokeStyle='#fff';g.lineWidth=14;g.stroke();g.restore()}
 tag('CAN WALL',570,335,44,C.ink,'#fff',back((t-.3)/.3));tag('PAPER',850,335,44,C.grn,'#fff',back((t-.95)/.3));tag('BOTH ABOUT 0.1 MM',725,1080,46,C.yel,C.ink,back((t-1.4)/.3))},
// 2 flat bottom gets pushed out
(t,d)=>{sky();const k=back((t-1.15)/.55),b=-95*Math.max(0,k)+(k>.9?4*Math.sin(t*30)*Math.exp(-3*(t-1.7)):0);const w=480,y=1040;cut(CX,y,w,660,b,t);
 for(let i=0;i<5;i++){const x=CX+(i-2)*82,e=12*Math.sin(t*10+i);arrow(x,y-235+e-b*.15,PI/2,165,C.red,30)}
 tag('FLAT BOTTOM',CX,275,68,C.ink,'#fff',back((t-.1)/.3));if(t>1.35)tag('BULGE!',CX,1240,76,C.red,'#fff',back((t-1.35)/.3));if(t>1.2){for(const s of[-1,1]){g.strokeStyle=C.red;g.lineWidth=12;g.lineCap='round';for(let i=0;i<2;i++){const a=PI/2+s*(.95+i*.25),r=230+i*14+6*Math.sin(t*20);g.beginPath();g.moveTo(CX+Math.cos(a)*r,y-60+Math.sin(a)*r);g.lineTo(CX+Math.cos(a)*(r+44),y-60+Math.sin(a)*(r+44));g.stroke()}}}},
// 3 wobble on the round bottom
(t,d)=>{sky('#ffd9a0','#fff3dc');table(1110);const w=400,h=590,R=330,a=.25*Math.sin(t*6.6)*mix(.55,1,cl(t));const cx=CX+R*a,cy=1110-R; // rolls on a round base of radius R
 shadow(cx,1122,150);g.save();g.translate(cx,cy);g.rotate(a);can(0,R-72,w,h,{b:-72});g.restore();
 g.strokeStyle=C.ink;g.lineWidth=12;g.lineCap='round';for(const s of[-1,1])for(let i=0;i<2;i++){g.beginPath();g.arc(CX,cy+100,480+i*40,-PI/2+s*1.0-.13,-PI/2+s*1.0+.13);g.stroke()}
 tag('WOBBLE!',CX,1230,80,C.red,'#fff',back((t-.35)/.3))},
// 4 dome turns into a dam seen from above
(t,d)=>{const k=pr(t,1.35,.45);domeClose(t,DP*Math.max(0,back(t/.5)));if(k>0){g.save();g.globalAlpha=k;damView(t);g.restore()}
 for(let i=0;i<5;i++){const u=.14+i*.18,p=dp(u),e=10*Math.sin(t*9+i);if(t>1.9)arrow(p[0],p[1]-215+e,PI/2,160,'#fff',28)}
 if(t<1.5)tag('CURVES INWARD',CX,300,66,C.ink,'#fff',back((t-.4)/.3));if(t>1.6)tag('ARCHED DAM, FROM ABOVE',CX,300,56,C.ink,'#fff',back((t-1.6)/.3))},
// 5 squeeze runs along the curve into the rim
(t,d)=>{const pu=.5+.5*Math.sin(t*7);domeClose(t+3,DP-7*pu);for(let i=0;i<7;i++){const u=.08+i*.14,p=dp(u),nx=(u-.5)*-1.15,A=PI/2+nx*.9*-1,L=150;const a=Math.atan2(1,(.5-u)*1.55);arrow(p[0]-Math.cos(a)*(L+34-12*pu),p[1]-Math.sin(a)*(L+34-12*pu),a,L,'#fff',28)}
 const q=pr(t,.5,.5);if(q>0){g.save();g.globalAlpha=q;g.lineCap='round';domeLine(DP-7*pu,18,C.red);for(const s of[-1,1])for(let i=0;i<4;i++){const f=((t*.75+i/4)%1),u=.5+s*(.04+.42*f),p=dp(u,DP-7*pu),p2=dp(u+s*.01,DP-7*pu);g.save();g.translate(...p);g.rotate(Math.atan2(p2[1]-p[1],p2[0]-p[0]));g.fillStyle=C.yel;g.strokeStyle=C.ink;g.lineWidth=6;g.beginPath();g.moveTo(34,0);g.lineTo(-20,-30);g.lineTo(-20,30);g.closePath();g.fill();g.stroke();g.restore()}g.restore()}
 tag('GAS PUSHES DOWN',CX,300,60,C.ink,'#fff',back((t-.2)/.3));if(t>2){const r=back((t-2)/.35);for(const x of[DL-26,DR+26]){g.strokeStyle=C.yel;g.lineWidth=18;g.beginPath();g.arc(x,DY+8,Math.max(1,r*(82+6*pu)),0,7);g.stroke()}tag('STRONG RIM',CX,1215,68,C.yel,C.ink,r)}},
// 6 thick flat against thin dome, then many cans
(t,d)=>{sky('#9fd6ee','#e9f8fd');const P=(x,thick,b,k)=>{g.save();g.translate(x,790);g.scale(k,k);const w=390,h=330;const pa=()=>{g.beginPath();g.moveTo(-w/2,-h);g.lineTo(-w/2,-70);g.quadraticCurveTo(-w/2,-25,-w*.39,0);g.quadraticCurveTo(0,-2*b,w*.39,0);g.quadraticCurveTo(w/2,-25,w/2,-70);g.lineTo(w/2,-h);};pa();g.fillStyle=LIQ;g.fill();
   g.save();g.clip();g.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<12;i++){g.beginPath();g.arc(((i*.618)%1-.5)*w*.9,-((t*90+i*41)%h),6+i%3*4,0,7);g.fill()}g.restore();pa();
   g.lineJoin='round';g.lineWidth=26;g.strokeStyle=C.ink;g.stroke();g.lineWidth=12;g.strokeStyle='#e6edf0';g.stroke();
   if(thick){const T=mix(12,64,pr(t,.55,.6));rr(-w*.41,-T+8,w*.82,T,10);g.fillStyle=C.red;g.fill();g.strokeStyle=C.ink;g.lineWidth=8;g.stroke()}g.restore()};
  P(285,1,0,back((t+.1)/.3));P(795,0,75,back((t)/.35));tag('FLAT',285,370,56,C.red,'#fff',back((t-.15)/.3));tag('DOME',795,370,56,C.grn,'#fff',back((t-.3)/.3));tag('THICK METAL',285,890,46,'#fff',C.red,back((t-1)/.3));tag('THIN METAL',795,890,46,'#fff',C.grn,back((t-1.3)/.3));
  const e=pr(t,1.75,.5);if(e>0){const y=1285;g.save();g.globalAlpha=e;g.fillStyle='#4b5a68';g.fillRect(0,y,W,46);g.fillStyle='#8a99a5';for(let i=0;i<14;i++){g.beginPath();g.arc(((i*90-t*420)%1260+1260)%1260-60,y+23,13,0,7);g.fill()}const cs=[TEAL,'#ef6a3a','#6a5acd','#e0a100'];for(let i=0;i<9;i++)can(((i*150-t*420)%1350+1350)%1350-130,y,122,222,{col:cs[i%4]});g.restore()}},
// 7 sealed: stiff. opened: crushes
(t,d)=>{sky('#2f6f9f','#8cc3de');const op=2.55,y=1110,w=350,h=640;table(y,'#2a4a66','#3d6384');shadow(CX,y+10,210);const sq=pr(t,3.1,.75),push=t<op?pr(t,.35,.35):1-pr(t,op-.05,.2)+pr(t,2.85,.25)*(t>2.85?1:0);const cr=sq*.95;
 const edge=wallX(w,h,-h*.5,cr)+5,sh=t<op&&t>.7?5*Math.sin(t*55):0,gap=(1-cl(push))*130;
 if(t<op){cut(CX,y,w,h,62,t);const e=10*Math.sin(t*10);for(const s of[-1,1])for(const yy of[-.28,-.72])arrow(CX+s*35,y+h*yy,s>0?0:PI,118+e,C.red,26)}
 else{can(CX,y,w,h,{open:1,cr});const u=t-op;g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<22;i++){const a=-PI/2+((i*.618)%1-.5)*1.1,v=420+i*37%260,l=u-(i%5)*.03;if(l<0||l>.7)continue;g.globalAlpha=1-l/.7;g.beginPath();g.arc(CX-40+Math.cos(a)*v*l,y-h-20+Math.sin(a)*v*l,10+30*l,0,7);g.fill()}g.globalAlpha=1;
  if(sq>0){g.fillStyle=LIQ;for(let i=0;i<26;i++){const l=t-3.1-i*.03;if(l<0||l>1.1)continue;const a=-PI/2+((i*.618)%1-.5)*.9,X=CX-40+Math.cos(a)*760*l,Y=y-h-10+Math.sin(a)*760*l+1300*l*l;if(Y>y)continue;g.beginPath();g.arc(X,Y,9+i%3*6,0,7);g.fill()}}}
 pad(CX-edge-gap+sh,y-h*.5,1);pad(CX+edge+gap-sh,y-h*.5,-1);
 if(t<op)tag('SEALED: STIFF',CX,270,70,C.grn,'#fff',back((t-.6)/.3));else tag('OPEN: EASY TO CRUSH',CX,270,66,C.red,'#fff',back((t-op-.1)/.3))},
// 8 underside of the can
(t,d)=>{sky('#0b6f75','#3fc0b4');g.save();g.translate(CX,CY);g.rotate(t*.06);for(let i=0;i<16;i++){g.rotate(PI/8);g.fillStyle='rgba(255,255,255,.09)';g.beginPath();g.moveTo(0,0);g.lineTo(-90,1300);g.lineTo(90,1300);g.fill()}g.restore();
 for(let i=0;i<22;i++){g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc((i*.618)%1*1080,1400-((t*(160+i%4*50)+i*131)%1350),8+i%4*6,0,7);g.fill()}
 const R=345*back((t+.1)/.4)*(1+.012*Math.sin(t*16)*cl(t*2));if(R>20){g.save();g.translate(CX,CY);const ci=(r,f,lw)=>{g.beginPath();g.arc(0,0,r,0,7);g.fillStyle=f;g.fill();if(lw){g.lineWidth=lw;g.strokeStyle=C.ink;g.stroke()}};const lg=(r,a,b)=>{const q=g.createLinearGradient(-r,-r,r,r);q.addColorStop(0,a);q.addColorStop(1,b);return q};
  ci(R,lg(R,'#1cc3bb','#0a5f66'),16);ci(R*.9,lg(R*.9,'#eef4f6','#8fa2ac'));ci(R*.8,lg(R*.8,'#ffffff','#c2ced4'),6);ci(R*.72,lg(R*.72,'#7b8e99','#f6fafb'),8);
  const q=g.createRadialGradient(R*.22,R*.24,R*.04,0,0,R*.7);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.45,'rgba(215,226,231,.7)');q.addColorStop(1,'rgba(90,110,122,.55)');g.beginPath();g.arc(0,0,R*.7,0,7);g.fillStyle=q;g.fill();
  const a=t*1.1-2;g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=R*.05;g.lineCap='round';g.beginPath();g.arc(0,0,R*.56,a,a+.8);g.stroke();g.beginPath();g.arc(0,0,R*.56,a+PI,a+PI+.35);g.stroke();g.restore()}
 tag('SMALL DENT',CX,300,72,C.ink,'#fff',back((t-.35)/.3));if(t>1.15)tag('BIG JOB',CX,1250,80,C.yel,C.ink,back((t-1.15)/.3))}];
