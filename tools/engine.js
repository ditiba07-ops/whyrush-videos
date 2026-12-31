const g=document.getElementById('c').getContext('2d'),W=1080,H=1920,PI=Math.PI;
let TL;const C={ink:'#10243b',sky:'#7cc6e8',sky2:'#cdeaf3',metal:'#dfe5e6',metal2:'#c3cdd1',red:'#f0432f',yel:'#ffd23f',cream:'#fff8e8',grn:'#17a673'};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=x=>{x=cl(x);return x*x*(3-2*x)},pr=(t,a,d)=>ss((t-a)/d),mix=(a,b,k)=>a+(b-a)*k;
const back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const F=(s,w=800)=>g.font=`${w} ${s}px Poppins`;
function rr(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function txt(s,x,y,size,col,al='center'){F(size);g.textAlign=al;g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y)}
function tag(s,x,y,size,bg,col,k=1){if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);F(size);const w=g.measureText(s).width+size*1.2;rr(-w/2,-size*.85,w,size*1.7,size*.35);g.fillStyle=bg;g.fill();txt(s,0,size*.06,size,col);g.restore()}
function sky(a=C.sky,b=C.sky2){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,W,H)}
function cloud(x,y,s,a=1){g.save();g.globalAlpha=a;g.fillStyle='#fff';g.translate(x,y);g.scale(s,s);g.beginPath();g.arc(-90,0,55,0,7);g.arc(-20,-35,80,0,7);g.arc(70,-10,62,0,7);g.arc(130,15,40,0,7);g.rect(-90,0,220,55);g.fill();g.restore()}
function arrow(x,y,ang,len,col,w=26){g.save();g.translate(x,y);g.rotate(ang);g.fillStyle=col;g.beginPath();g.moveTo(0,-w/2);g.lineTo(len-w*1.5,-w/2);g.lineTo(len-w*1.5,-w*1.25);g.lineTo(len,0);g.lineTo(len-w*1.5,w*1.25);g.lineTo(len-w*1.5,w/2);g.lineTo(0,w/2);g.closePath();g.fill();g.restore()}
function glow(x,y,r,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(255,70,40,${a})`);q.addColorStop(1,'rgba(255,70,40,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function person(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);g.lineCap='round';g.strokeStyle='#26405c';g.lineWidth=34;const q=o.walk||0;g.beginPath();g.moveTo(0,-150);g.lineTo(-45*Math.sin(q)-10,0);g.moveTo(0,-150);g.lineTo(45*Math.sin(q)+10,0);g.stroke();g.fillStyle='#ff8a2b';rr(-48,-330,96,195,34);g.fill();g.fillStyle='#ffe96b';g.fillRect(-48,-235,96,20);g.strokeStyle='#ff8a2b';g.lineWidth=28;g.beginPath();g.moveTo(10,-295);if(o.push)g.lineTo(125,-240);else{g.lineTo(80,-215)}g.stroke();g.fillStyle='#d79a6b';g.beginPath();g.arc(8,-382,46,0,7);g.fill();g.fillStyle=C.yel;g.beginPath();g.arc(8,-392,54,PI,0);g.fill();rr(-56,-400,140,16,8);g.fill();g.lineCap='butt';g.restore()}
const CX=540,CY=780;let SHOW={};
function chunks(s){const w=s.split(' '),o=[];let c=[];for(const x of w){c.push(x);const L=c.join(' ').length;if(L>=15||/[.,?!]$/.test(x)){o.push(c.join(' '));c=[]}}if(c.length)o.push(c.join(' '));return o}
// captions: SHOW maps spoken words to what is displayed, e.g. {'nineteen fifty-four':'1954'}
function cap(t){let i=TL.lines.findIndex(l=>t>=l[0]-.02&&t<l[0]+l[1]+.2);if(i<0)return;let [a,d,s]=TL.lines[i];for(const k in SHOW)s=s.replace(k,SHOW[k]);const wt=x=>{for(const k in SHOW)x=x.replace(SHOW[k],k);return x.length+(/[.,?!]$/.test(x)?4:0)};const c=chunks(s),tot=c.reduce((q,x)=>q+wt(x),0);let u=(t-a)/d*tot,j=0;while(j<c.length-1&&u>=wt(c[j])){u-=wt(c[j]);j++}
 const k=.88+.12*back(u/3),s2=c[j].replace(/[.,]$/,'').toUpperCase();g.wordSpacing='16px';let z=88;F(z);while(g.measureText(s2).width>880){z-=2;F(z)}g.save();g.translate(W/2,1440);g.scale(k,k);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=26;g.strokeStyle=C.ink;g.strokeText(s2,0,0);g.fillStyle='#fff';g.fillText(s2,0,0);g.restore();g.wordSpacing='0px'}
function start(i){return i?TL.lines[i][0]-.12:0}
function draw(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.setLineDash([]);const n=S.length-1;let i=0;while(i<n&&t>=start(i+1))i++;const st=start(i),en=i<n?start(i+1):TL.end;g.save();S[i](t-st,en-st);g.restore();cap(t)}
