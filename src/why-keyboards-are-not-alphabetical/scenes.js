SHOW={'eighteen sixty-eight':'1868'};
const U=96,KX=96,KY=[790,900,1010];
const QW={},AB={},O70={};
['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'].forEach((r,j)=>[...r].forEach((c,i)=>QW[c]=[KX+(i+[0,.25,.75][j])*U,KY[j]]));
['ABCDEFGHI','JKLMNOPQR','STUVWXYZ'].forEach((r,j)=>[...r].forEach((c,i)=>AB[c]=[KX+(i+[.5,.5,1][j])*U,KY[j]]));
// April 1870 machine: vowels on top, consonants still in order (_ = symbol keys)
['AEI__YUO','BCDFGHJKLM','ZXWVTSRQPN'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!='_')O70[c]=[KX+(i+[0,.25,.75][j])*U-(j==2?.5*U:0),KY[j]]}));
const AZ=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],hh=n=>{const s=Math.sin(n*91.7+4.1)*43758.5;return s-Math.floor(s)};
// key: v 0 modern square .. 1 vintage round, p pressed 0..1
function key(x,y,c,o={}){const s=o.s||1,v=o.v||0,p=o.p||0,R=43;g.save();g.globalAlpha*=o.a??1;g.translate(x,y);g.rotate(o.rot||0);g.scale(s,s);
 const r=mix(18,R,v);rr(-R,-R+12,2*R,2*R,r);g.fillStyle=C.ink;g.fill();g.translate(0,p*10);rr(-R,-R,2*R,2*R,r);g.fillStyle=o.bg||(v>.5?'#fdf3d8':'#ffffff');g.fill();g.lineWidth=v>.5?8:5;g.strokeStyle=v>.5?(o.ring||'#b9964f'):C.ink;g.stroke();if(c)txt(c,0,3,48,o.col||C.ink);g.restore()}
const move=(A,B,c,k)=>{const h=Math.sin(PI*k)*-70*(hh(c.charCodeAt(0))+.4);return[mix(A[c][0],B[c][0],k),mix(A[c][1],B[c][1],k)+h]};
const sepia=()=>sky('#d9b77d','#f3e3bf');
function table(){g.fillStyle='#a8743f';g.fillRect(0,1190,W,H);g.fillStyle='#8f6033';g.fillRect(0,1190,W,16)}
// machine body with paper; lines = typed text
function machine(lines,rise=0,wood=0,a=1){g.save();g.globalAlpha=a;const top=640;rr(290,330-rise,500,360+rise,10);g.fillStyle='#fffdf5';g.fill();g.lineWidth=6;g.strokeStyle=C.ink;g.stroke();lines.forEach((l,i)=>txt(l,CX,top-75-(lines.length-1-i)*82,64,C.ink));
 for(const s of[-1,1]){rr(CX+s*365-28,top-52,56,84,14);g.fillStyle='#b9964f';g.fill();g.stroke()}rr(200,top-38,680,66,33);g.fillStyle='#39434d';g.fill();g.stroke();
 g.beginPath();g.moveTo(62,top+30);g.lineTo(1018,top+30);g.lineTo(1062,1130);g.quadraticCurveTo(1066,1195,1015,1195);g.lineTo(65,1195);g.quadraticCurveTo(14,1195,18,1130);g.closePath();g.fillStyle=wood?'#7a4a26':'#2b3a4a';g.fill();g.lineWidth=8;g.stroke();g.restore()}
function snail(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.lineCap='round';g.lineJoin='round';g.strokeStyle=C.ink;g.fillStyle='#e8c48b';const w=8*Math.sin(t*5);g.lineWidth=9;g.beginPath();g.moveTo(-150-w,0);g.quadraticCurveTo(-90,-40,0,-40);g.lineTo(80,-45);g.quadraticCurveTo(95,-130,135,-132);g.quadraticCurveTo(185,-125,175,-75);g.quadraticCurveTo(165,0,100,0);g.closePath();g.fill();g.stroke();for(const q of[125,160]){g.beginPath();g.moveTo(q,-128);g.lineTo(q+12+w*.4,-180);g.stroke();g.beginPath();g.arc(q+12+w*.4,-186,13,0,7);g.fillStyle='#fff';g.fill();g.stroke();g.beginPath();g.arc(q+16+w*.4,-186,5,0,7);g.fillStyle=C.ink;g.fill()}
 g.beginPath();g.arc(-15,-105,88,0,7);g.fillStyle='#ff8a2b';g.fill();g.stroke();g.beginPath();for(let i=0;i<=60;i++){const a=i*.24,r=70*(1-i/62);const X=-15+r*Math.cos(a),Y=-105+r*Math.sin(a);i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke();g.beginPath();g.arc(140,-62,18,.2,1.6);g.stroke();g.restore()}
// pointing hand, fingertip at x,y
function hand(x,y){g.save();g.translate(x,y);g.lineWidth=8;g.strokeStyle=C.ink;g.lineJoin='round';g.fillStyle='#d79a6b';rr(-75,370,210,900,20);g.fillStyle='#ff8a2b';g.fill();g.stroke();g.fillStyle='#d79a6b';rr(-105,205,70,150,34);g.fill();g.stroke();rr(-60,170,190,225,60);g.fill();g.stroke();for(const i of[2,1,0]){rr(10+i*42,160+i*10,52,110,26);g.fill();g.stroke()}rr(-36,0,72,290,36);g.fill();g.stroke();g.fillStyle='#d79a6b';g.fillRect(-30,240,60,60);rr(-20,12,40,46,18);g.fillStyle='#f3cfae';g.fill();g.restore()}
const MSG='MEET ME AT TEN',MO={M:'--',E:'.',T:'-',A:'.-',N:'-.'};
function qrow(t,f){for(const c of AZ)f(c,QW[c],'DFGHJKL'.includes(c))}
const S=[
(t,d)=>{sepia();table();const n=Math.floor(cl((t-1.9)/1.1)*9),rise=60*pr(t,0,.5);machine(['ABCDEFGHI'.slice(0,n)],rise);for(const[i,c]of AZ.entries()){const k=pr(t,.25+i*.028,.6),p=move(QW,AB,c,k),hot=Math.abs((t-1.9)/1.1*9-i-.5)<.6;key(p[0],p[1],c,{v:k,p:hot?1:0,bg:hot?C.yel:0})}},
(t,d)=>{sepia();table();const w=cl((t-.9)/1.6)*14,L=[...'ABCDEFGHIJKLMN'];machine([L.slice(0,Math.floor(w)).join('')],20,1);const x0=85,ww=65;g.lineJoin='round';
 rr(x0-14,770,14*ww+28,400,12);g.fillStyle='#4a2a13';g.fill();L.forEach((c,i)=>{const hot=t>.9&&Math.floor(w)==i,q=hot?10:0;rr(x0+i*ww+2,784+q,ww-4,362,[0,0,10,10]);g.fillStyle=hot?C.yel:'#fffaf0';g.fill();g.lineWidth=4;g.strokeStyle=C.ink;g.stroke();txt(c,x0+i*ww+ww/2,1095+q,44,C.ink)});
 [...'ZYXWVUTSRQPO'].forEach((c,i)=>{const x=x0+(i+1)*ww;rr(x-23,784,46,205,[0,0,8,8]);g.fillStyle='#1d2630';g.fill();txt(c,x,945,34,'#fff')});
 tag('1868',CX,240,100,'#4a3620','#fff',back(t/.35))},
(t,d)=>{sepia();table();machine([]);for(const[i,c]of AZ.entries()){const k=pr(t,.1+hh(i+3)*.5,.6),p=move(AB,QW,c,k);key(p[0],p[1],c,{v:1,rot:Math.sin(PI*k)*(hh(i)-.5)*2})}
 const q=back((t-.35)/.3);if(t>.35&&t<1.9){g.save();g.translate(CX,480);g.scale(q,q);txt('?',0,0,250,C.red);g.restore()}
 if(t>1.75){const x=mix(-180,800,cl((t-1.75)/(d-1.75)));snail(x,748,1.15,t);tag('THE FAMOUS STORY',CX,250,62,C.ink,'#fff',back((t-1.8)/.3))}},
(t,d)=>{sky();cloud(200-t*20,300,.9);cloud(880-t*25,1150,1.1);const b=t*3.2,pe=b%1<.35?1:0,pr2=(b+.5)%1<.35?1:0,k=back(t/.3);
 for(const[c,x,p]of[['W',-20,0],['T',1100,0],['E',353,pe],['R',727,pr2]])key(x,560,c,{s:4*(k>0?k:.01),p,bg:p?C.yel:0,a:p||c=='E'||c=='R'?1:.45});
 ['VERY','NEVER','WATER','HERE'].forEach((w,i)=>{const s=.55+i*.55,q=back((t-s)/.25);if(t<s||q<=0)return;const x=i%2?775:305,y=i<2?950:1120;g.save();g.translate(x,y);g.scale(q,q);rr(-215,-70,430,140,26);g.fillStyle='#fff';g.fill();g.lineWidth=6;g.strokeStyle=C.ink;g.stroke();F(88);const W0=g.measureText(w).width,j=w.lastIndexOf('ER'),a=g.measureText(w.slice(0,j)).width,m=g.measureText('ER').width;rr(-W0/2+a-6,-52,m+12,104,14);g.fillStyle=C.yel;g.fill();txt(w,0,6,88,C.ink);g.restore()});
 if(t>2.5)tag('SIDE BY SIDE',CX,280,66,C.grn,'#fff',back((t-2.5)/.3))},
(t,d)=>{sepia();const n=[...MSG],st=.5,per=(d-st-.25)/n.length,u=(t-st)/per,i=Math.max(0,Math.min(n.length-1,Math.floor(u))),f=cl(u-i),c=n[i],code=MO[c]||'';
 // pole + wire
 g.strokeStyle='#4a3620';g.lineWidth=20;g.beginPath();g.moveTo(80,1085);g.lineTo(80,330);g.moveTo(20,390);g.lineTo(150,390);g.stroke();const wp=k=>[mix(130,300,k),390+610*k*k*.95];g.lineWidth=7;g.strokeStyle=C.ink;g.beginPath();for(let j=0;j<=20;j++){const q=wp(j/20);j?g.lineTo(...q):g.moveTo(...q)}g.stroke();for(let j=0;j<5;j++){const q=wp((t*.9+j/5)%1);g.beginPath();g.arc(...q,13,0,7);g.fillStyle=C.red;g.fill()}
 // operator
 g.fillStyle='#35506e';rr(360,690,300,420,90);g.fill();g.lineWidth=7;g.strokeStyle=C.ink;g.stroke();g.fillStyle='#d79a6b';g.beginPath();g.arc(510,590,92,0,7);g.fill();g.stroke();g.fillStyle='#17a673';g.beginPath();g.arc(510,572,98,PI,0);g.closePath();g.fill();g.stroke();rr(395,562,230,26,13);g.fill();g.stroke();g.fillStyle=C.ink;for(const e of[485,550]){g.beginPath();g.arc(e,612,9,0,7);g.fill()}g.lineWidth=8;g.beginPath();g.arc(518,632,22,.3,2.4);g.stroke();
 // desk
 g.fillStyle='#a8743f';g.fillRect(0,1080,W,H);g.fillStyle='#8f6033';g.fillRect(0,1080,W,16);
 // clicking sounder
 const clk=code&&f<.7&&(f/.7*code.length)%1<.55?1:0;rr(170,1040,270,44,10);g.fillStyle='#7a4a26';g.fill();g.lineWidth=6;g.strokeStyle=C.ink;g.stroke();for(const x of[215,265]){rr(x,960,42,80,8);g.fillStyle='#c0562c';g.fill();g.stroke()}g.save();g.translate(385,945);g.rotate(clk?-.02:.13);rr(-195,-14,225,28,10);g.fillStyle='#e0b24c';g.fill();g.stroke();g.restore();rr(372,945,26,95,6);g.fillStyle='#e0b24c';g.fill();g.stroke();if(clk){g.strokeStyle=C.red;g.lineWidth=9;g.lineCap='round';for(const r of[60,95]){g.beginPath();g.arc(230,925,r,-2.3,-1.0);g.stroke()}}
 // small typewriter
 g.lineWidth=7;g.strokeStyle=C.ink;rr(655,650,350,250,8);g.fillStyle='#fffdf5';g.fill();g.stroke();const ty=MSG.slice(0,i+(f>.6?1:0)*(u>0?1:0));txt(ty.slice(0,8),685,735,56,C.ink,'left');txt(ty.slice(8),685,815,56,C.ink,'left');rr(610,870,440,50,25);g.fillStyle='#39434d';g.fill();g.stroke();g.beginPath();g.moveTo(640,920);g.lineTo(1020,920);g.lineTo(1060,1130);g.lineTo(600,1130);g.closePath();g.fillStyle='#2b3a4a';g.fill();g.stroke();for(let r=0;r<3;r++)for(let j=0;j<8;j++){const h=u>0&&f>.55&&f<.85&&c!=' '&&hh(i)*24|0;g.beginPath();g.arc(662+j*48-r*4+(j-3.5)*r*3,965+r*52,17,0,7);g.fillStyle=(u>0&&f>.55&&c!=' '&&h==r*8+j)?C.yel:'#fdf3d8';g.fill()}
 // arms
 g.strokeStyle='#35506e';g.lineWidth=50;g.lineCap='round';g.beginPath();g.moveTo(625,790);g.quadraticCurveTo(620,960,700,985+(f>.55?8:0));g.stroke();g.fillStyle='#d79a6b';g.beginPath();g.arc(712,990+(f>.55?8:0),30,0,7);g.fill();
 // decoder strip
 rr(230,230,620,170,40);g.fillStyle=C.ink;g.fill();if(u>0&&code){let x=300;[...code].forEach((m,j)=>{if(f/.6*code.length<j+.05)return;const w=m=='-'?120:44;rr(x,293,w,44,22);g.fillStyle=C.yel;g.fill();x+=w+24});arrow(610,315,0,90,'#fff',20);if(f>.6)txt(c,775,322,120,'#fff')}},
(t,d)=>{sepia();table();machine([]);g.save();const e=pr(t,.8,.5);for(const j of[3,4,8])key(KX+j*U,KY[0],'',{v:1,a:1-e});g.restore();for(const[i,c]of AZ.entries()){const st=.75+Math.floor(hh(i+8)*3)*.6+hh(i)*.15,k=pr(t,st,.55),p=move(O70,QW,c,k),stay='DFGHJKL'.includes(c);if(!stay)key(p[0],p[1],c,{v:1,bg:k>0&&k<1?C.yel:0})}for(const c of 'DFGHJKL')key(...QW[c],c,{v:1});
 const b=t>2.55;tag(b?'1882':'1870',CX,480,120,b?C.grn:'#4a3620','#fff',b?.8+.2*back((t-2.55)/.3):back(t/.3))},
(t,d)=>{sky();cloud(200-t*20,380,1);cloud(850-t*25,300,.8);const k=pr(t,.0,.4),dm=pr(t,1.3,.4);rr(40,700,1000,410,40);g.fillStyle='#33475c';g.fill();g.lineWidth=8;g.strokeStyle=C.ink;g.stroke();
 qrow(t,(c,p,h)=>{const mid='ASDFGHJKL'.includes(c),j=h?0:Math.sin(t*22+p[0])*3*(1-cl((t-1)*3));key(p[0]+j,p[1],c,{a:mid?1:1-.65*dm,bg:mid&&t>1.4?'#fff1b0':0})});if(t>1.4){const q=back((t-1.4)/.3);g.save();g.lineWidth=12;g.strokeStyle=C.red;rr(CX-490*q,842,980*q,118,30);g.stroke();g.restore();arrow(CX,470+14*Math.sin(t*9),PI/2,200,C.red,60)}},
(t,d)=>{sky();rr(40,700,1000,410,40);g.fillStyle='#33475c';g.fill();g.lineWidth=8;g.strokeStyle=C.ink;g.stroke();const L=[...'DFGHJKL'],T0=.15,ST=T7(d);qrow(t,(c,p,h)=>{if(!h)key(...p,c,{a:.3})});L.forEach((c,i)=>{const s=T0+i*ST,on=t>s,b=on?1+.35*Math.sin(PI*cl((t-s)/.3)):1;key(...QW[c],c,{s:b,bg:on?C.yel:0});if(on){const q=back((t-s)/.25);if(q>0)key(CX+(i-3)*132,480,c,{s:1.35*q,bg:C.yel})}});if(t>T0+7*ST+.1)tag('STILL IN ORDER',CX,270,72,C.grn,'#fff',back((t-T0-7*ST-.1)/.3))},
(t,d)=>{sky('#1d3f73','#5fa3c8');const k=pr(t,.15,.5),L=[...'DEFGHIJKL'],fx=mix(108,972,cl((t-1.5)/1.5));g.save();g.globalAlpha=k;rr(34,685,1012,160,36);g.fillStyle='#16304f';g.fill();g.lineWidth=6;g.strokeStyle='#9cc8e6';g.stroke();g.restore();qrow(t,(c,p)=>{if(!L.includes(c))key(...p,c,{a:.3*(1-k)})});L.forEach((c,i)=>{const v='EI'.includes(c),q=v?pr(t,.85,.5):k,X=CX+(i-4)*108,p=[mix(QW[c][0],X,q),mix(QW[c][1],760,q)-(v?Math.sin(PI*q)*90:0)],w=t>1.5&&Math.abs(fx-X)<54?1:0;key(p[0],p[1],c,{s:1.18,p:w,bg:w?'#fff':v?'#7ff0c0':C.yel})});if(t>1.2)hand(fx,mix(1500,800,pr(t,1.2,.3)));if(t>1.35)tag('E + I JUST MOVED UP A ROW',CX,480,50,C.grn,'#fff',back((t-1.35)/.3))}];
function T7(d){return (d-1.7)/7}
