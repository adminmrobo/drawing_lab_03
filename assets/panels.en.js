/* 구조 먼저 그리기 연구실 03 · 얼굴 편 — 실험 패널 모음 (외부 라이브러리 없음) */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var C={teal:'#0f8f84',orange:'#e8731a',navy:'#1e2f6e',blue:'#2458d6',green:'#13733a',red:'#c9302c',purple:'#6b4fb0',grid:'#e3e8ee',muted:'#5b6874',ink:'#16212b'};
var KFONT='"IBM Plex Sans KR","Malgun Gothic","Noto Sans KR",sans-serif';
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var P={};

/* ---------- 공용 도구 ---------- */
function el(tag,a,parent){var e=document.createElementNS(NS,tag);for(var k in a){if(a[k]!=null)e.setAttribute(k,a[k]);}if(parent)parent.appendChild(e);return e;}
function ktxt(p,x,y,s,a){a=a||{};var t=el('text',{x:x,y:y,'font-size':a.size||13,fill:a.fill||C.muted,'font-family':KFONT,'text-anchor':a.anchor||'start','font-weight':a.weight||'normal'},p);t.textContent=s;return t;}
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Experiment figure: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','Experiment figure: '+noteOf(h));h.appendChild(c);return c;}
function out(h){return h.parentNode.querySelector('.readout');}
function ctl(h){return h.parentNode.querySelector('.ctrl');}
function f2(v,d){d=d==null?2:d;if(d===0)return String(Math.round(v));var m=Math.pow(10,d);var s=(Math.round(v*m)/m).toFixed(d);s=s.replace(/\.?0+$/,'');if(s==='-0')s='0';return s;}
function num(v,d){return v<0?'−'+f2(-v,d):f2(v,d);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function hex(c){c=c.replace('#','');return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];}
function rgb(a){return 'rgb('+a.map(function(v){return Math.round(clamp(v,0,255));}).join(',')+')';}
function mix(c1,c2,t){var a=hex(c1),b=hex(c2);return rgb([lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]);}
function shade(c,k){var a=hex(c);return rgb([a[0]*k,a[1]*k,a[2]*k]);}
function rad(d){return d*Math.PI/180;}
function seg(h,sel,cb){var bs=ctl(h).querySelectorAll(sel);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b);});});}
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function onIn(inp,f){inp.addEventListener('input',f);}
function svgPt(s,e){var m=s.getScreenCTM().inverse();var q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m);}

function board(el_,items){el_.innerHTML=items.map(function(it){return '<div class="'+(it[2]?'good':'bad')+'"><span>'+it[0]+'</span><b>'+it[1]+'</b></div>';}).join('');}
function say(el_,lines){el_.innerHTML=lines.map(function(l){return '<div class="line"><img src="../assets/chars/'+l[0]+'_'+l[1]+'.webp" alt="" width="48" height="48"><div class="bub"><b>'+l[2]+'</b>'+l[3]+'</div></div>';}).join('');}
function missions(el_,state,touched){el_.querySelectorAll('li').forEach(function(li,i){if(touched&&state[i])li.classList.add('done');});}
var DONE={};
/* ===================== 얼굴 그리기 도구 (SVG) ===================== */
var FC={ink:'#2a2230',skin:'#F8E3D3',guide:'#e0337f',guide2:'#9aa5b1',iris:'#4a3b5c',hot:'#e8731a'};
function pth(s,d,a){a=a||{};return el('path',{d:d,fill:a.fill||'none',stroke:a.stroke||FC.ink,'stroke-width':a.w||2.2,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function hline(s,x1,x2,y,lab,col,right){el('line',{x1:x1,y1:y,x2:x2,y2:y,stroke:col||FC.guide,'stroke-width':1.6,'stroke-dasharray':'6 4'},s);if(lab)ktxt(s,right?x2+6:x1-6,y+4,lab,{size:12.5,fill:col||FC.guide,anchor:right?'start':'end',weight:'bold'});}
function P2(x,y){return x.toFixed(1)+','+y.toFixed(1);}
/* 앞에서 본 얼굴. o.sex 'f'|'m', o.H 머리 높이, 비율 값은 모두 예시 기준값 */
function faceGeo(o){var sex=o.sex||'f',cx=o.cx||260,top=o.top||40,G={sex:sex,cx:cx,top:top};
  if(sex==='f'){var H=o.H||340,R=H/2;G.H=H;G.R=R;G.cy=top+R;G.chin=top+H;G.xw=R*(o.shave==null?0.86:o.shave);G.half=G.xw;}
  else{var r=o.r||(o.H||340)/3.1,a=(o.attach==null?0.1:o.attach)*r,rect=1.3*r,tip=(o.tip==null?0.7:o.tip)*r;G.r=r;G.cy=top+r;G.y1=G.cy+a;G.jaw=G.y1+rect;G.chin=G.jaw+tip;G.H=G.chin-top;G.xw=0.97*r;G.half=G.xw;G.cut=o.cut==null?0.45:o.cut;}
  var sh=(o.shift||0)*G.H;G.eyelid=top+G.H*(o.eyelid==null?0.5:o.eyelid)+sh;
  G.nose=G.chin-G.H*(o.nose==null?(sex==='f'?0.25:0.27):o.nose)+sh;
  G.mouth=G.nose+(G.chin-G.nose)*(o.mouth==null?(sex==='f'?0.5:1/3):o.mouth);
  G.hair=top+G.H*(o.hair==null?(sex==='f'?1/6:0.17):o.hair);
  return G;}
function contourD(G,o){var cx=G.cx,top=G.top;
  if(G.sex==='f'){var R=G.R,cy=G.cy,xw=G.xw,cb=o.cheek==null?0.55:o.cheek;
    return 'M'+P2(cx,top)+' C'+P2(cx-R*0.56,top)+' '+P2(cx-xw,cy-R*0.62)+' '+P2(cx-xw,cy-R*0.05)+' C'+P2(cx-xw,cy+R*cb)+' '+P2(cx-R*0.36,G.chin-R*0.1)+' '+P2(cx,G.chin)+' C'+P2(cx+R*0.36,G.chin-R*0.1)+' '+P2(cx+xw,cy+R*cb)+' '+P2(cx+xw,cy-R*0.05)+' C'+P2(cx+xw,cy-R*0.62)+' '+P2(cx+R*0.56,top)+' '+P2(cx,top)+'Z';}
  var r=G.r,yA2=G.cy-Math.sqrt(Math.max(0,r*r-G.xw*G.xw)),jx=0.9*r,fw=0.32*r*G.cut,tipY=G.chin;
  var jy=G.jaw;var cornerIn=0.06*r;
  return 'M'+P2(cx,top)+' A'+r+','+r+' 0 0 0 '+P2(cx-G.xw,yA2)+' L'+P2(cx-G.xw,G.y1)+' L'+P2(cx-jx,jy-cornerIn)+' Q'+P2(cx-jx+2,jy)+' '+P2(cx-jx+cornerIn*1.2,jy+cornerIn)+' L'+P2(cx-fw,tipY)+(fw>0?' L'+P2(cx+fw,tipY):'')+' L'+P2(cx+jx-cornerIn*1.2,jy+cornerIn)+' Q'+P2(cx+jx-2,jy)+' '+P2(cx+jx,jy-cornerIn)+' L'+P2(cx+G.xw,G.y1)+' L'+P2(cx+G.xw,yA2)+' A'+r+','+r+' 0 0 0 '+P2(cx,top)+'Z';}
function eyeF(s,x,y,w,h,side,o){/* x: 눈 가운데, y: 위 눈꺼풀 높이 */
  var sex=o.sex,tilt=o.tilt||0,lid=o.lid||0,inX=x-side*w/2,outX=x+side*w/2;var g=el('g',{},s);
  var inY=y+h*0.22,outY=y+h*0.12-tilt*h*0.3;
  if(sex==='f'){el('ellipse',{cx:x,cy:y+h*0.56,rx:w*0.34,ry:h*0.44,fill:FC.iris},g);el('ellipse',{cx:x,cy:y+h*0.62,rx:w*0.16,ry:h*0.24,fill:'#1d1622'},g);el('circle',{cx:x-side*w*0.12,cy:y+h*0.38,r:w*0.08,fill:'#fff'},g);
    pth(g,'M'+P2(inX+side*w*0.08,y+h*0.95)+' Q'+P2(x,y+h*1.05)+' '+P2(outX-side*w*0.1,y+h*0.9),{w:1.6});}
  else{el('circle',{cx:x+side*w*0.02,cy:y+h*0.5,r:h*0.42,fill:FC.iris},g);el('circle',{cx:x+side*w*0.02,cy:y+h*0.52,r:h*0.2,fill:'#1d1622'},g);
    pth(g,'M'+P2(inX,inY+h*0.1)+' Q'+P2(x,y+h*1.15)+' '+P2(outX,outY+h*0.35),{w:1.3});}
  if(lid>0){var ly=y+lid*h;el('path',{d:'M'+P2(inX-side*2,y-h*0.5)+' L'+P2(outX+side*3,y-h*0.5)+' L'+P2(outX+side*3,outY+lid*h*0.9)+' Q'+P2(x,ly)+' '+P2(inX-side*2,inY+lid*h*0.6)+'Z',fill:FC.skin},g);
    pth(g,'M'+P2(inX,inY)+' Q'+P2(x,y-h*0.12)+' '+P2(outX,outY),{w:1,op:.45});inY+=lid*h*0.6;outY+=lid*h*0.9;y=ly-h*0.12;}
  pth(g,'M'+P2(inX,inY)+' Q'+P2(x,y-h*0.12)+' '+P2(outX,outY),{w:sex==='f'?4.2:3});
  if(sex==='f')pth(g,'M'+P2(outX,outY)+' l'+P2(side*w*0.12,-h*0.08),{w:2.6});
  return g;}
function brow(s,x,y,w,side,sex,raise){raise=raise||0;var g=pth(s,'M'+P2(x-side*w*0.5,y+2+raise*4)+' Q'+P2(x,y-(sex==='f'?4:3))+' '+P2(x+side*w*0.55,y+2-raise*10),{w:sex==='f'?1.6:2.8});return g;}
function faceFront(s,o){o=o||{};var G=faceGeo(o),cx=G.cx,sex=G.sex,g=el('g',{},s);
  var ew=o.ew||(sex==='f'?0.44*G.R:0.5*G.r),eh=ew*(o.eyeRatio||(sex==='f'?0.92:0.48)),gap=(o.gap==null?(sex==='f'?1.1:1):o.gap)*ew;
  G.ew=ew;G.eh=eh;G.gapPx=gap;
  if(o.neck){var nw=o.neckW||(sex==='f'?ew*1.05:ew*1.25);el('rect',{x:cx-nw,y:G.chin-G.H*0.12,width:2*nw,height:G.H*0.32,fill:FC.skin},g);pth(g,'M'+P2(cx-nw,G.chin-G.H*0.1)+' L'+P2(cx-nw,G.chin+G.H*0.2)+' M'+P2(cx+nw,G.chin-G.H*0.1)+' L'+P2(cx+nw,G.chin+G.H*0.2));}
  if(o.hairCol){var hb=o.hairCol;el('path',{d:'M'+P2(cx-G.half*1.12,G.eyelid+G.H*0.28)+' Q'+P2(cx-G.half*1.25,G.top-G.H*0.06)+' '+P2(cx,G.top-G.H*0.06)+' Q'+P2(cx+G.half*1.25,G.top-G.H*0.06)+' '+P2(cx+G.half*1.12,G.eyelid+G.H*0.28)+'Z',fill:hb,stroke:FC.ink,'stroke-width':2},g);}
  // 귀
  var eT=o.earTop!=null?o.earTop:(sex==='f'?G.eyelid+eh*0.5:G.eyelid),eB=o.earBot!=null?o.earBot:(sex==='f'?G.nose-G.H*0.015:G.nose-G.H*0.02);
  [-1,1].forEach(function(d){var ex=cx+d*(G.half*(sex==='f'?0.9:0.93));pth(g,'M'+P2(ex,eT)+' C'+P2(ex+d*G.H*0.11,eT-6)+' '+P2(ex+d*G.H*0.115,eB)+' '+P2(ex,eB),{fill:FC.skin,w:2});});
  el('path',{d:contourD(G,o),fill:FC.skin,stroke:FC.ink,'stroke-width':2.6,'stroke-linejoin':'round'},g);
  G.earTop=eT;G.earBot=eB;
  if(o.hairCol){var hd='M'+P2(cx-G.half*1.05,G.eyelid-eh*0.2)+' Q'+P2(cx-G.half*1.1,G.top-G.H*0.04)+' '+P2(cx,G.top-G.H*0.05)+' Q'+P2(cx+G.half*1.1,G.top-G.H*0.04)+' '+P2(cx+G.half*1.05,G.eyelid-eh*0.2);
    var n=9;for(var i=0;i<=n;i++){var x=cx+G.half*(1.0-2*i/n);var tip=i%2===1;var y=tip?G.eyelid-eh*(0.45+0.1*((i*7)%3)):G.hair+G.H*(0.05+0.02*Math.abs(i-n/2)/n*4);if(i===0||i===n)y=G.eyelid-eh*0.2;hd+=' L'+P2(x,y);}
    el('path',{d:hd+'Z',fill:o.hairCol,stroke:FC.ink,'stroke-width':2,'stroke-linejoin':'round'},g);}
  // 눈·눈썹
  var exs=[cx-gap/2-ew/2,cx+gap/2+ew/2];G.eyes=exs;
  exs.forEach(function(x,i){var d=i?1:-1;eyeF(g,x,G.eyelid,ew,eh,d,{sex:sex,tilt:o.tilt,lid:o.lid});
    var by=o.browY!=null?o.browY:(sex==='f'?G.eyelid-eh*0.8:G.eyelid-eh*1.0);brow(g,x+d*ew*0.04,by,ew*1.05,d,sex,o.brow);G.browY=by;});
  // 코
  if(sex==='f'){pth(g,'M'+P2(cx-1,G.nose-G.H*0.03)+' Q'+P2(cx-5,G.nose-G.H*0.012)+' '+P2(cx-1,G.nose),{w:1.6});}
  else{pth(g,'M'+P2(cx+3,G.eyelid+eh*0.6)+' L'+P2(cx+5,G.nose-G.H*0.03),{w:1.5,op:.8});pth(g,'M'+P2(cx-7,G.nose-G.H*0.015)+' Q'+P2(cx-3,G.nose+2)+' '+P2(cx+4,G.nose),{w:1.8});}
  // 입
  var mw=sex==='f'?G.R*0.17:G.r*0.3;pth(g,'M'+P2(cx-mw,G.mouth)+' Q'+P2(cx,G.mouth+(o.smile==null?4:o.smile))+' '+P2(cx+mw,G.mouth),{w:sex==='f'?2:2.2});
  if(o.glasses){var gl=o.glasses,rh=eh*(gl.rim||1.3),rw=ew*1.25;exs.forEach(function(x){var y0=G.eyelid+eh*0.5-rh/2+(gl.drop||0)*eh;
      if(gl.under)pth(g,'M'+P2(x-rw/2,y0+rh*0.25)+' L'+P2(x-rw/2,y0+rh)+' L'+P2(x+rw/2,y0+rh)+' L'+P2(x+rw/2,y0+rh*0.25),{stroke:C.blue,w:3});
      else el('rect',{x:x-rw/2,y:y0,width:rw,height:rh,rx:4,fill:'none',stroke:C.blue,'stroke-width':3},g);});
    pth(g,'M'+P2(exs[0]+rw/2,G.eyelid+eh*0.3)+' Q'+P2(cx,G.eyelid+eh*0.1)+' '+P2(exs[1]-rw/2,G.eyelid+eh*0.3),{stroke:C.blue,w:2.5});}
  if(o.guide){var gx1=cx-G.half-40,gx2=cx+G.half+26;var L=o.guide===true?['hair','eyelid','nose','mouth']:o.guide;
    var lab={hair:'Hairline',eyelid:'Upper eyelid',nose:'Under the nose',mouth:'Mouth',brow:'Eyebrow'};L.forEach(function(k){var y=k==='brow'?G.browY:G[k];hline(s,gx1+30,gx2,y,lab[k],k==='mouth'||k==='hair'?FC.guide2:FC.guide,true);});
    el('line',{x1:gx1+20,y1:G.top,x2:gx1+20,y2:G.chin,stroke:FC.guide2,'stroke-width':1.5},s);el('line',{x1:gx1+14,y1:G.top,x2:gx1+26,y2:G.top,stroke:FC.guide2,'stroke-width':1.5},s);el('line',{x1:gx1+14,y1:G.chin,x2:gx1+26,y2:G.chin,stroke:FC.guide2,'stroke-width':1.5},s);}
  G.g=g;return G;}
/* 옆얼굴(왼쪽을 본다) */
function sideGeo(o){var sex=o.sex||'f',cx=o.cx||270,cy=o.cy||190,r=o.r||120;var G={sex:sex,cx:cx,cy:cy,r:r,top:cy-r};
  G.chin=sex==='f'?cy+0.8*r:cy+0.95*r;G.H=G.chin-G.top;G.front=cx-r;G.W=2*r;
  G.eyelid=G.top+G.H*0.5;G.brow=G.eyelid-G.H*(sex==='f'?0.045:0.035);
  if(sex==='m'){var a=G.H*0.17,b=(G.H-a)/3;G.hair=G.top+a;G.brow=G.hair+b;var mid=o.mid==null?1:o.mid;var rest=G.chin-G.brow;G.nose=G.brow+rest*mid/(1+mid);G.eyelid=G.top+G.H*0.5;}
  else{var midf=o.mid==null?1:o.mid;var rest2=G.chin-G.brow;G.nose=G.brow+rest2*0.55*midf/(0.55*midf+0.45);G.hair=G.top+G.H/6;}
  G.mouth=G.nose+(G.chin-G.nose)*(sex==='f'?0.45:1/3);return G;}
function faceSide(s,o){o=o||{};var G=sideGeo(o),cx=G.cx,cy=G.cy,r=G.r,sex=G.sex,F=G.front,root=el('g',{},s);
  var ng=el('g',{},root),g=el('g',{},root);var rot=o.chinUp||0;if(rot)g.setAttribute('transform','rotate('+rot+' '+(cx+0.05*r)+' '+(cy+0.55*r)+')');
  // 목 기하
  var na=rad(o.neckAngle==null?5:o.neckAngle),nw=(o.neckW||(sex==='f'?0.25:0.5))*G.W,ncx=cx+0.05*r,fx0=ncx-nw/2,bx0=ncx+nw/2;
  var jc=sex==='f'?[cx-0.12*r,cy+0.6*r]:[cx+0.02*r,cy+0.72*r],chinX=sex==='f'?F+0.12*r:F+0.05*r,cp=[chinX+0.08*r,G.chin];
  var tt=clamp((fx0-cp[0])/(jc[0]-cp[0]),0,1),yT=cp[1]+tt*(jc[1]-cp[1]);var N=[bx0+0.04*r,cy+0.62*r];var nb=G.chin+0.95*r,dx=Math.tan(na)*(nb-yT);
  var curve=o.curve!==false;
  el('path',{d:'M'+P2(fx0,cy+0.3*r)+' L'+P2(fx0,yT)+' L'+P2(fx0+dx,nb)+' L'+P2(bx0+dx,nb)+' L'+P2(bx0,N[1])+' L'+P2(bx0,cy+0.3*r)+'Z',fill:FC.skin},ng);
  // 머리
  var bk=1+(o.back||0)*0.22,backX=cx+r*bk;var lip=o.lip==null?(sex==='f'?0.15:0.6):o.lip,nk=o.noseK||1;
  var up='M'+P2(N[0],N[1])+' C'+P2(N[0]+0.25*r,N[1]-0.04*r)+' '+P2(backX,cy+0.35*r)+' '+P2(backX,cy-0.05*r)+' C'+P2(backX,cy-0.62*r)+' '+P2(cx+0.38*r,cy-r)+' '+P2(cx,cy-r)+' C'+P2(cx-0.6*r,cy-r)+' '+P2(F,cy-0.66*r)+' '+P2(F+0.02*r,cy-0.3*r)+' L'+P2(F+0.01*r,G.brow-0.05*r)+' Q'+P2(F+0.06*r,G.brow)+' '+P2(F+0.04*r,G.eyelid+0.06*r);
  if(sex==='f')up+=' L'+P2(F+0.0*r,G.nose-0.1*r)+' L'+P2(F-0.1*r*nk,G.nose-0.025*r)+' L'+P2(F-0.01*r,G.nose+0.03*r)+' L'+P2(F-0.01*r-lip*0.06*r,G.mouth-0.05*r)+' L'+P2(F+0.02*r,G.mouth-0.01*r)+' L'+P2(F-0.02*r-lip*0.08*r,G.mouth+0.02*r)+' L'+P2(F+0.03*r,G.mouth+0.08*r);
  else up+=' L'+P2(F-0.2*r*nk,G.nose-0.02*r)+' L'+P2(F+0.0*r,G.nose+0.03*r)+' L'+P2(F-0.04*r-lip*0.06*r,G.mouth-0.04*r)+' L'+P2(F+0.03*r,G.mouth)+' L'+P2(F-0.01*r-lip*0.07*r,G.mouth+0.05*r)+' Q'+P2(F-0.04*r-lip*0.04*r,G.mouth+0.12*r)+' '+P2(F+0.02*r,G.mouth+0.15*r);
  up+=' L'+P2(chinX-0.03*r,G.chin-0.07*r)+' Q'+P2(chinX-0.02*r,G.chin+0.01*r)+' '+P2(cp[0],cp[1])+' L'+P2(fx0,yT);
  el('path',{d:up+' L'+P2(jc[0],jc[1])+' L'+P2(N[0],N[1])+'Z',fill:FC.skin},g);
  // 목 선(머리와 잇는 곳)
  var fr=curve?'M'+P2(fx0-0.1*r,yT-0.01*r)+' Q'+P2(fx0,yT)+' '+P2(fx0+dx*0.12,yT+0.13*r)+' L'+P2(fx0+dx,nb):'M'+P2(fx0,yT)+' L'+P2(fx0+dx,nb);
  var bkL=curve?'M'+P2(N[0]+0.1*r,N[1]-0.12*r)+' Q'+P2(bx0,N[1])+' '+P2(bx0+dx*0.12,N[1]+0.16*r)+' L'+P2(bx0+dx,nb):'M'+P2(N[0],N[1])+' L'+P2(bx0,N[1])+' L'+P2(bx0+dx,nb);
  pth(ng,fr,{w:2.2});pth(ng,bkL,{w:2.2});
  pth(g,up,{w:2.6});
  if(sex==='m')pth(g,'M'+P2(jc[0],jc[1])+' L'+P2(jc[0]+0.08*r,jc[1]-0.18*r),{w:1.4,op:.7});
  // 귀
  var ex=F+(o.earX==null?(sex==='f'?0.55:0.66):o.earX)*G.W,eT=sex==='f'?G.eyelid+G.H*0.02:G.brow,eB=sex==='f'?G.nose+G.H*0.03:G.nose+G.H*0.01;G.earX=ex;G.earT=eT;G.earB=eB;
  if(o.scm)pth(ng,'M'+P2(ex+0.08*r,eB)+' L'+P2(fx0+dx*0.9+0.05*r,nb-6),{stroke:FC.guide,w:5,op:.7});
  pth(g,'M'+P2(ex-0.04*r,eT+0.02*r)+' C'+P2(ex+0.02*r,eT-0.06*r)+' '+P2(ex+0.14*r,eT-0.02*r)+' '+P2(ex+0.12*r,(eT+eB)/2)+' C'+P2(ex+0.1*r,eB)+' '+P2(ex+0.02*r,eB+0.02*r)+' '+P2(ex-0.04*r,eB-0.02*r),{fill:FC.skin,w:2});
  pth(g,'M'+P2(ex+0.01*r,eT+0.06*r)+' Q'+P2(ex+0.08*r,eT+0.04*r)+' '+P2(ex+0.07*r,(eT+eB)/2),{w:1.3});
  // 눈(기울인 삼각김밥)
  var er=rad(o.eyeRot==null?(sex==='f'?10:20):o.eyeRot),ew=sex==='f'?0.1*r:0.13*r,eh=sex==='f'?0.15*r:0.09*r,e0=[F+0.08*r,G.eyelid];
  var tri=[[0,0],[ew,-eh*0.08],[ew*0.45,eh]].map(function(p){var c=Math.cos(er),s_=Math.sin(er);return [e0[0]+p[0]*c+p[1]*s_, e0[1]-p[0]*s_*0.35+p[1]*c];});
  el('path',{d:'M'+P2(tri[0][0],tri[0][1])+' Q'+P2((tri[0][0]+tri[1][0])/2,tri[0][1]-3)+' '+P2(tri[1][0],tri[1][1])+' Q'+P2(tri[1][0]-1,tri[2][1]-eh*0.3)+' '+P2(tri[2][0],tri[2][1])+' Q'+P2(tri[0][0]+1,tri[2][1]-eh*0.4)+' '+P2(tri[0][0],tri[0][1])+'Z',fill:FC.iris,stroke:FC.ink,'stroke-width':1.6},g);
  pth(g,'M'+P2(tri[0][0]-1,tri[0][1])+' L'+P2(tri[1][0]+3,tri[1][1]-1),{w:sex==='f'?3.6:2.6});
  pth(g,'M'+P2(F+0.06*r,G.brow-0.02*r)+' Q'+P2(F+0.13*r,G.brow-0.05*r)+' '+P2(F+0.2*r+(sex==='m'?0.06*r:0),G.brow-0.01*r),{w:sex==='f'?1.6:2.8});
  G.eyeTri=tri;G.g=root;G.nape=N;G.backX=backX;
  if(o.guide){var x1=F-0.42*r,x2=cx+r*1.25;var lab={hair:'Hairline',brow:'Eyebrow',eyelid:'Upper eyelid',nose:'Under the nose',mouth:'Mouth'};(o.guide===true?['eyelid','nose']:o.guide).forEach(function(k){hline(s,x1,x2,G[k],lab[k],k==='brow'||k==='hair'?FC.guide2:FC.guide,true);});}
  return G;}
/* 앞에서 본 목·어깨 */
function bustFront(s,o){var sex=o.sex||'f',cx=o.cx||260,top=o.top||30,H=o.H||170;var G=faceGeo({sex:sex,cx:cx,top:top,H:H});var hw=G.half*2;
  var F=faceFront(s,{sex:sex,cx:cx,top:top,H:H});var eyeIn=F.gapPx/2,pupil=F.gapPx/2+F.ew/2;
  var nw=(o.neckW==null?(sex==='f'?1:1):o.neckW)*(sex==='f'?eyeIn:pupil);var triW=(o.triW||(sex==='f'?1.15:2.1))*hw,triH=(o.triH||(sex==='f'?0.2:0.33))*G.H;
  var nTop=G.chin-G.H*0.12,nBot=G.chin+(o.neckL||(sex==='f'?0.24:0.16))*G.H,ty=nBot+triH;
  var g=el('g',{},s);s.insertBefore(g,F.g);
  el('path',{d:'M'+P2(cx-nw,nTop)+' L'+P2(cx-nw,nBot)+' Q'+P2(cx-nw-6,nBot+triH*0.5)+' '+P2(cx-triW/2,ty)+' Q'+P2(cx-triW/2-12,ty+8)+' '+P2(cx-triW/2-10,ty+G.H*0.45)+' L'+P2(cx+triW/2+10,ty+G.H*0.45)+' Q'+P2(cx+triW/2+12,ty+8)+' '+P2(cx+triW/2,ty)+' Q'+P2(cx+nw+6,nBot+triH*0.5)+' '+P2(cx+nw,nBot)+' L'+P2(cx+nw,nTop)+'Z',fill:FC.skin},g);
  pth(g,'M'+P2(cx-nw,nTop)+' L'+P2(cx-nw,nBot)+' Q'+P2(cx-nw-6,nBot+triH*0.5)+' '+P2(cx-triW/2,ty)+' Q'+P2(cx-triW/2-12,ty+8)+' '+P2(cx-triW/2-10,ty+G.H*0.45)+' M'+P2(cx+nw,nTop)+' L'+P2(cx+nw,nBot)+' Q'+P2(cx+nw+6,nBot+triH*0.5)+' '+P2(cx+triW/2,ty)+' Q'+P2(cx+triW/2+12,ty+8)+' '+P2(cx+triW/2+10,ty+G.H*0.45),{w:2.2});
  pth(g,'M'+P2(cx-triW*0.32,ty-triH*0.05)+' Q'+P2(cx-triW*0.15,ty-triH*0.25)+' '+P2(cx-6,ty-triH*0.1)+' M'+P2(cx+triW*0.32,ty-triH*0.05)+' Q'+P2(cx+triW*0.15,ty-triH*0.25)+' '+P2(cx+6,ty-triH*0.1),{w:1.4,op:.8});
  if(o.tri)el('path',{d:'M'+P2(cx-triW/2,ty)+' L'+P2(cx,nBot)+' L'+P2(cx+triW/2,ty)+'Z',fill:'rgba(224,51,127,.12)',stroke:FC.guide,'stroke-width':1.6},s);
  if(o.chest){var chH=(sex==='f'?1:1.5)*G.H,chW=G.H*1.08;el('ellipse',{cx:cx,cy:ty-triH*0.3+chH/2,rx:chW/2,ry:chH/2,fill:'none',stroke:FC.guide,'stroke-width':1.6,'stroke-dasharray':'6 4'},s);}
  return {G:G,F:F,nw:nw,triW:triW,triH:triH,hw:hw,eyeIn:eyeIn,pupil:pupil,ty:ty,nBot:nBot};}
function pick(h,sel){return ctl(h).querySelector(sel);}
function rv(h,name){var e=pick(h,'[name='+name+']');return e?(e.type==='checkbox'?e.checked:+e.value):null;}
function allIn(h,f){ctl(h).querySelectorAll('input,select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function bg(s,W,H){el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);}
function seg2(h,cb){var bs=ctl(h).querySelectorAll('button[data-v]');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b.dataset.v);});});}
function verdict(ok,txt){return '<span style="color:'+(ok?C.green:C.red)+';font-weight:700">'+(ok?'✔ ':'⚠ ')+txt+'</span>';}

/* ===================== 1부 정면 얼굴(모아) ===================== */
P.p1_lines=function(h){var W=520,H=440;
  function draw(){var e=rv(h,'eye')/100,n=rv(h,'nose')/100;var s=svgOf(h,W,H);bg(s,W,H);
    el('circle',{cx:250,cy:220,r:180,fill:'none',stroke:'#d0d6de','stroke-width':1.5},s);el('line',{x1:250,y1:40,x2:250,y2:400,stroke:'#d0d6de','stroke-dasharray':'4 4'},s);
    var G=faceFront(s,{sex:'f',cx:250,top:40,H:360,eyelid:e,nose:n,guide:true,hairCol:rv(h,'hair')?'#D8C09A':null});
    var top=40,HH=360;[[0.5,'1/2'],[0.75,'1/4']].forEach(function(q){var y=top+HH*q[0];el('line',{x1:28,y1:y,x2:52,y2:y,stroke:C.teal,'stroke-width':3},s);ktxt(s,24,y+4,q[1],{size:12,fill:C.teal,anchor:'end',weight:'bold'});});
    var e24=e*24,n24=n*24;out(h).innerHTML='Based on head height 24, the upper eyelid is <b> from the top'+f2(e24,1)+'</b>, under-nose from chin <b>'+f2(n24,1)+'</b>. '+
      verdict(Math.abs(e-0.5)<0.021,Math.abs(e-0.5)<0.021?'Eyelid at the center (12)':'Eyelid '+(e<0.5?'Upward':'Downward')+' Bias — forehead '+(e<0.5?'Narrow':'Wide')+' appears')+' · '+
      verdict(Math.abs(n-0.25)<0.021,Math.abs(n-0.25)<0.021?'Under-nose line is at 1/4 from the chin (6)':'Under-nose line is off the 1/4 mark — the lower face is '+(n>0.25?'Short':'Long')+' appears');}
  allIn(h,draw);draw();};
P.p1_shave=function(h){var W=520,H=420;
  function draw(){var cb=rv(h,'cheek')/100,k=rv(h,'shave')/100;var s=svgOf(h,W,H);bg(s,W,H);
    el('circle',{cx:260,cy:210,r:170,fill:'rgba(224,51,127,.10)',stroke:'#d0d6de','stroke-width':1.5},s);
    var G=faceFront(s,{sex:'f',cx:260,top:40,H:340,cheek:cb,shave:k});
    var bulge=G.cy+G.R*(0.42+cb*0.6);hline(s,60,470,G.mouth,'Mouth height',FC.guide2,true);el('circle',{cx:260-G.xw-2,cy:bulge,r:7,fill:FC.hot,stroke:'#fff','stroke-width':2},s);el('circle',{cx:260+G.xw+2,cy:bulge,r:7,fill:FC.hot,stroke:'#fff','stroke-width':2},s);
    var rel=(bulge-G.mouth)/G.H;var lab=rel>0.03?'Round, youthful impression':rel<-0.05?'Slim, mature impression':'Medium — basic face';
    out(h).innerHTML='The fullest part of the cheek (orange dot) is <b>'+(rel>=0?'Downward ':'Upward ')+f2(Math.abs(rel)*100,1)+'%</b> → <b>'+lab+'</b>. Thickness of the sides trimmed from the circle (pink): at eye~nose height <b>'+f2((1-k)*100,0)+'%</b>. '+(k>0.9?verdict(false,'Trimmed too little, so the face looks broad and flat'):k<0.78?verdict(false,'Trimmed too much, the cheeks look hollow.'):verdict(true,'The trimmed thickness is appropriate.'))+' <span class="hint">Even for adults in their 20s, the impression changes depending only on where the cheeks are placed.</span>';}
  allIn(h,draw);draw();};
P.p1_eyes=function(h){var W=520,H=400,tilt=0;seg2(h,function(v){tilt=+v;draw();});
  function draw(){var gap=rv(h,'gap')/100;var s=svgOf(h,W,H);bg(s,W,H);var G=faceFront(s,{sex:'f',cx:260,top:30,H:340,gap:gap,tilt:tilt,hairCol:'#D8C09A'});
    var y=G.eyelid-4,ew=G.ew,eh=G.eh;var xs=[G.cx-G.half,G.eyes[0]-ew/2,G.eyes[0]+ew/2,G.eyes[1]-ew/2,G.eyes[1]+ew/2,G.cx+G.half];
    for(var i=0;i<5;i++){el('rect',{x:xs[i],y:y,width:Math.max(0,xs[i+1]-xs[i]),height:eh+8,fill:i%2?'none':'rgba(224,51,127,.12)',stroke:FC.guide,'stroke-width':1.4},s);}
    var side=(G.half*2-2*ew-G.gapPx)/2;out(h).innerHTML='Taking eye width as 1, the space between the eyes <b>'+f2(gap,2)+'</b>, eyes~outline <b>'+f2(side/ew,2)+'</b> (total '+f2(2+gap+2*side/ew,2)+'). '+
      (gap<0.95?verdict(false,'The eyes look crowded toward the center because the space between them is narrow.'):gap>1.45?verdict(false,'The eyes are spaced too wide, looking pushed toward the outside of the face.'):verdict(true,'Slightly wider than one eye — appropriate.'))+' · Shape: <b>'+(tilt>0?'Upturned eyes (cut a small triangle from the outer upper corner)':tilt<0?'Drooping eyes (cut a small triangle from the inner upper corner)':'Default eyes')+'</b>';}
  onIn(pick(h,'[name=gap]'),draw);draw();};
P.p1_parts=function(h){var W=520,H=440;
  function draw(){var sh=rv(h,'shift')/1000,m=rv(h,'mouth')/100;var s=svgOf(h,W,H);bg(s,W,H);
    var G=faceFront(s,{sex:'f',cx:260,top:40,H:340,shift:sh,mouth:m,hairCol:'#D8C09A',guide:['eyelid','nose','mouth']});
    var midR=(G.nose-G.eyelid)/G.H,low=(G.chin-G.nose)/G.H;out(h).innerHTML='Move the entire region <b>'+f2(sh*100,1)+'%</b> lowered · Mouth at <b>'+f2(m*100,0)+'%</b> point. Eyelid to nose base <b>'+f2(midR*100,1)+'%</b> / Nose base to chin <b>'+f2(low*100,1)+'%</b>. '+
      (sh<0.008?'Keep the reference as is — this works, but the middle may look slightly long.':sh<=0.026?verdict(true,'Lowered slightly, so the face looks compact'):verdict(false,'Lowered too much, the chin looks short and the forehead looks wide.'))+' · '+(Math.abs(m-0.5)<=0.08?verdict(true,'The mouth sits roughly midway between the nose and chin'):verdict(false,m<0.5?'The mouth is stuck to the nose':'The mouth is stuck to the chin'));}
  allIn(h,draw);draw();};
/* ===================== 2부 정면 남성(박사) ===================== */
P.p2_shogi=function(h){var W=520,H=470;
  function draw(){var at=rv(h,'attach')/100,tip=rv(h,'tip')/100,cut=rv(h,'cut')/100;var s=svgOf(h,W,H);bg(s,W,H);var r=105;
    el('circle',{cx:260,cy:30+r,r:r,fill:'none',stroke:'#c7ced8','stroke-width':1.5,'stroke-dasharray':'4 4'},s);
    var G=faceFront(s,{sex:'m',cx:260,top:30,r:r,attach:at,tip:tip,cut:cut});
    var ratio=G.H/(2*G.xw);var bad=tip>1.0,shortF=ratio<1.45;
    out(h).innerHTML='Face length ÷ width = '+f2(G.H,0)+' ÷ '+f2(2*G.xw,0)+' = <b>'+f2(ratio,2)+'</b> · Place the piece from the circle center at <b>'+f2(at,2)+'r</b> attached below · chin tip trim <b>'+f2(cut*100,0)+'%</b>. '+
      (bad?verdict(false,'The pawn is long and the chin is pointed, so the balance is poor'):shortF?verdict(false,'The face is too short, so a masculine long face does not come across'):verdict(true,'A naturally long face'))+(cut>=0.5&&!bad?' · The chin tip is cut wide, giving a angular male jaw.':'');}
  allIn(h,draw);draw();};
P.p2_thirds=function(h){var W=520,H=470;
  function draw(){var b=rv(h,'brow')/100,n=rv(h,'nose')/100;var s=svgOf(h,W,H);bg(s,W,H);var r=110,top=30;var G0=faceGeo({sex:'m',cx:250,top:top,r:r});var HH=G0.H,hair=top+HH*0.17;
    var by=top+HH*b,ny=top+HH*n;var G=faceFront(s,{sex:'m',cx:250,top:top,r:r,browY:by-4,nose:(G0.chin-ny)/HH,hairCol:'#3a3a44'});
    [[hair,'Hairline'],[by,'Eyebrow'],[ny,'Under the nose'],[G.chin,'Chin']].forEach(function(q){hline(s,120,420,q[0],q[1],FC.guide,true);});
    var a=by-hair,bb=ny-by,c=G.chin-ny,mx=Math.max(a,bb,c),mn=Math.min(a,bb,c);var t=HH/26;
    out(h).innerHTML='Based on head height 26: hairline~eyebrow <b>'+f2(a/t,1)+'</b> · Eyebrow to nose base <b>'+f2(bb/t,1)+'</b> · Nose base to chin <b>'+f2(c/t,1)+'</b>. '+((mx-mn)/t<=0.8?verdict(true,'The three intervals are equal — a balanced face'):bb>c?verdict(false,'The middle is long, so the face looks stretched'):verdict(false,'Spacing is uneven'));}
  allIn(h,draw);draw();};
P.p2_compare=function(h){var W=560,H=440,mode='both';seg2(h,function(v){mode=v;draw();});
  function draw(){var s=svgOf(h,W,H);bg(s,W,H);var HH=360,top=40;
    if(mode!=='m'){var F=faceFront(s,{sex:'f',cx:mode==='both'?150:280,top:top,H:HH,guide:mode==='f'?true:null});}
    if(mode!=='f'){var M=faceFront(s,{sex:'m',cx:mode==='both'?410:280,top:top,H:HH,guide:mode==='m'?true:null});}
    if(mode==='both'){var Fg=faceGeo({sex:'f',cx:150,top:top,H:HH}),Mg=faceGeo({sex:'m',cx:410,top:top,H:HH});[['eyelid','Upper eyelid'],['nose','Under the nose'],['mouth','Mouth']].forEach(function(k,i){el('line',{x1:40,y1:Fg[k[0]],x2:270,y2:Fg[k[0]],stroke:FC.guide,'stroke-dasharray':'5 4'},s);el('line',{x1:290,y1:Mg[k[0]],x2:530,y2:Mg[k[0]],stroke:C.blue,'stroke-dasharray':'5 4'},s);ktxt(s,280,(Fg[k[0]]+Mg[k[0]])/2+4,k[1],{size:11.5,anchor:'middle',fill:C.ink});});}
    var Fg2=faceGeo({sex:'f',top:0,H:24}),Mg2=faceGeo({sex:'m',top:0,H:24});
    out(h).innerHTML='Based on head height 24 · Female: from nose base to chin <b>'+f2(24-Fg2.nose,1)+'</b>, mouth from chin <b>'+f2(24-Fg2.mouth,1)+'</b>, eye height:width <b>1:1</b>, space between eyes <b>slightly wider than 1 eye</b> · Male: under-nose <b>'+f2(24-Mg2.nose,1)+'</b> (slightly higher), mouth <b>'+f2(24-Mg2.mouth,1)+'</b> (nose-side 1/3), eyes <b>1:2</b>, space between eyes <b>1 eye</b>. Both upper eyelids <b>12 (1/2)</b>.';}
  draw();};
P.p2_neck=function(h){var W=540,H=460,sex='m';seg2(h,function(v){sex=v;draw();});
  function draw(){var nk=rv(h,'neck')/100,tw=rv(h,'tri')/100;var s=svgOf(h,W,H);bg(s,W,H);var B=bustFront(s,{sex:sex,cx:270,top:30,H:180,neckW:nk,triW:tw,tri:true,chest:rv(h,'chest')});
    var okN=Math.abs(nk-1)<=0.15,okT=sex==='m'?tw>=2&&tw<=2.4:tw>=1.05&&tw<=1.3;
    out(h).innerHTML=(sex==='m'?'Male':'Female')+' · Neck width = '+(sex==='m'?'Between the black pupils':'Between the eyes')+' × <b>'+f2(nk,2)+'</b> · Shoulder triangle width = head width × <b>'+f2(tw,2)+'</b>. '+verdict(okN,okN?'Neck thickness is appropriate':nk<1?'The neck is thin, making the head look like it\'s floating':'The neck is thick, making it look dull')+' · '+verdict(okT,okT?'Shoulder width is appropriate':(sex==='m'?'A male\'s shoulders are a little over twice the head width.':'Female shoulders slightly wider than the head'));}
  allIn(h,draw);draw();};
/* ===================== 3부 옆얼굴(시아·박사) ===================== */
P.p3_frame=function(h){var W=540,H=440,sex='f';seg2(h,function(v){sex=v;pick(h,'[name=rot]').value=0;draw();});
  function draw(){var rot=rv(h,'rot');var s=svgOf(h,W,H);bg(s,W,H);var cx=290,cy=190,r=125;
    if(sex==='f'){el('circle',{cx:cx,cy:cy,r:r,fill:'none',stroke:'#c7ced8','stroke-dasharray':'4 4'},s);pth(s,'M'+P2(cx-r,cy)+' L'+P2(cx-r,cy+0.8*r)+' L'+P2(cx-0.1*r,cy+0.62*r),{stroke:FC.guide,w:2.4,op:.7});}
    else{el('rect',{x:cx-r*1.02,y:cy-r,width:r*2.08,height:r*1.85,fill:'none',stroke:'#c7ced8','stroke-dasharray':'4 4'},s);pth(s,'M'+P2(cx-r,cy+0.05*r)+' L'+P2(cx-r*0.95,cy+0.95*r)+' L'+P2(cx+0.02*r,cy+0.74*r)+' L'+P2(cx+0.08*r,cy+0.05*r),{stroke:C.blue,w:2.2,op:.7});el('ellipse',{cx:cx+0.05*r,cy:cy-0.12*r,rx:r*1.02,ry:r*0.86,fill:'none',stroke:'#c7ced8','stroke-dasharray':'4 4'},s);}
    var G=faceSide(s,{sex:sex,cx:cx,cy:cy,r:r,eyeRot:rot,guide:['eyelid']});
    var t=G.eyeTri;el('line',{x1:t[0][0],y1:t[0][1]-30,x2:t[0][0],y2:t[0][1]+40,stroke:FC.guide2,'stroke-dasharray':'4 3'},s);
    var want=sex==='f'?10:20;out(h).innerHTML=(sex==='f'?'Female: circle + L-shape, with a pointed nose tip':'Male: a slightly wide box + a tilted cup (jaw) + a lying egg (head)')+' · The side eye is a tilted triangle rice ball, starting from the eyebrow root <b>'+rot+'° inward. '+verdict(Math.abs(rot-want)<=4,Math.abs(rot-want)<=4?'Reference ('+want+'° inside/outside) matches':rot<want?'Tilted too little, so the eyes stick to the front of the face and it looks flat':'Tilted too much, the eyes look sunk into the face.');}
  onIn(pick(h,'[name=rot]'),draw);draw();};
P.p3_ear=function(h){var W=540,H=440,sex='f';seg2(h,function(v){sex=v;draw();});
  function draw(){var ex=rv(h,'ear')/100;var s=svgOf(h,W,H);bg(s,W,H);var cx=290,cy=190,r=125;var G=faceSide(s,{sex:sex,cx:cx,cy:cy,r:r,earX:ex});
    el('line',{x1:G.front,y1:G.top-12,x2:G.front+G.W,y2:G.top-12,stroke:FC.guide2,'stroke-width':1.5},s);el('line',{x1:cx,y1:G.top-20,x2:cx,y2:G.chin,stroke:FC.guide2,'stroke-dasharray':'4 4'},s);ktxt(s,cx,G.top-24,'1/2',{size:12,anchor:'middle',fill:FC.guide2});
    el('line',{x1:G.earX,y1:G.top-20,x2:G.earX,y2:G.chin,stroke:FC.guide,'stroke-width':2},s);
    var d20=ex*20;var ok=sex==='f'?ex>=0.52&&ex<=0.6:ex>=0.62&&ex<=0.72;
    out(h).innerHTML='If forehead-to-back-of-head is 20, the front of the ear is <b>'+f2(d20,1)+'</b> ('+f2(ex*100,0)+'%). '+verdict(ok,ok?(sex==='f'?'Slightly behind the 1/2 point — female standard':'Well behind the 1/2 point — male standard closer to real people'):ex<0.5?'Ear ahead of the 1/2 line — the face looks flat and the back of the head looks large.':'Ear too far back — the face looks elongated.');}
  onIn(pick(h,'[name=ear]'),draw);draw();};
P.p3_nose=function(h){var W=540,H=440,sex='m';seg2(h,function(v){sex=v;draw();});
  function draw(){var mid=rv(h,'mid')/100,lip=rv(h,'lip')/100;var s=svgOf(h,W,H);bg(s,W,H);var G=faceSide(s,{sex:sex,cx:300,cy:185,r:120,mid:mid,lip:lip,guide:sex==='m'?['hair','brow','nose']:['brow','nose']});
    hline(s,G.front-50,G.front+G.W*1.1,G.chin,'Chin',FC.guide2,true);
    var a=G.nose-G.brow,b=G.chin-G.nose;var monkey=a>b*1.15,lipBad=sex==='f'?lip>0.45:false;
    out(h).innerHTML='Eyebrow~nose base : nose base~chin = <b>'+f2(a/b,2)+'</b> : 1 · Lip undulation <b>'+f2(lip*100,0)+'%</b>. '+(monkey?verdict(false,'The middle is long, making the face look stretched (like a monkey face)'):verdict(true,'Spacing is even'))+' · '+(sex==='f'?(lipBad?verdict(false,'In an anime-style female side profile, large lip contours make the mouth area look protruding — omit them or keep them small by pushing the chin slightly forward'):verdict(true,'An anime-style expression with lip relief reduced slightly')):(lip<0.3?verdict(false,'Male lips need contour to get closer to semi-realistic.'):verdict(true,'Masculine lip contour')));}
  allIn(h,draw);draw();};
P.p3_neck=function(h){var W=540,H=460,sex='f';seg2(h,function(v){sex=v;draw();});
  function draw(){var ang=rv(h,'ang'),nw=rv(h,'nw')/100,cur=rv(h,'curve');var s=svgOf(h,W,H);bg(s,W,H);var G=faceSide(s,{sex:sex,cx:290,cy:160,r:110,neckAngle:ang,neckW:nw,curve:cur,scm:true});
    el('circle',{cx:G.cx,cy:G.cy,r:5,fill:FC.guide},s);var ok1=ang>=3&&ang<=8,want=sex==='f'?0.25:0.5,ok2=Math.abs(nw-want)<=0.05;
    out(h).innerHTML='Neck tilt <b>'+ang+'°</b> · neck width = head width × <b>'+f2(nw,2)+'</b> · The pink band is the neck muscle (sternocleidomastoid) running from behind the ear down to the middle of the collarbone. '+verdict(ok1,ok1?'Tilted about 5°':ang<3?'Standing rigidly upright, it looks like a doll at attention.':'Bent forward too much, it looks like forward head posture.')+' · '+verdict(ok2,ok2?(sex==='f'?'1/4 of head width':'1/2 of head width'):'Neck thickness relative to the reference ('+(sex==='f'?'1/4':'1/2')+') is different')+' · '+(cur?verdict(true,'Head and neck connected with a curve'):verdict(false,'Connected without curves, looking stiff like a doll'));}
  allIn(h,draw);draw();};
/* ===================== 4부 변형과 점검(하루) ===================== */
P.p4_jito=function(h){var W=520,H=380;
  function draw(){var lid=rv(h,'lid')/100,br=rv(h,'brow')/100;var s=svgOf(h,W,H);bg(s,W,H);faceFront(s,{sex:'f',cx:260,top:30,H:320,lid:lid,brow:br,hairCol:'#E9909A',smile:lid>0.3?1:4});
    var lab=lid<0.15?'Default eyes':br>0.5?'Half-closed eyes + raised eyebrows → a bold, confident impression':'Half-closed eyes → a lazy or indifferent impression';out(h).innerHTML='Upper eyelid <b>'+f2(lid*100,0)+'%</b> lowered and eyebrows <b>'+f2(br*100,0)+'%</b> raised → <b>'+lab+'</b>. A faint line remains where the original eyelid was (marking that the eye size is unchanged).';}
  allIn(h,draw);draw();};
P.p4_glasses=function(h){var W=520,H=380;
  function draw(){var rim=rv(h,'rim')/100,un=rv(h,'under'),sx=rv(h,'drop')/100;var s=svgOf(h,W,H);bg(s,W,H);var G=faceFront(s,{sex:'f',cx:260,top:30,H:320,hairCol:'#E9909A',glasses:{rim:rim,under:un,drop:sx}});
    var rh=G.eh*rim,top=G.eyelid+G.eh*0.5-rh/2+sx*G.eh,eyeT=G.eyelid,eyeB=G.eyelid+G.eh;var lines=un?[top+rh]:[top,top+rh];var cover=0;lines.forEach(function(y){if(y>eyeT+G.eh*0.15&&y<eyeB-G.eh*0.1)cover+=1;});
    var irisT=G.eyelid-G.eh*0.2,irisB=G.eyelid+G.eh*1.2;var hit=lines.filter(function(y){return y>irisT&&y<irisB;}).length;
    out(h).innerHTML='Rim (lens frame) height = eye height × <b>'+f2(rim,2)+'</b>'+(un?' · Top-less underrim':' · Whole frame')+' · Frames that cross the eyes or sit too close <b>'+hit+'</b> line. '+(hit?verdict(false,'The frame sits on the eyes and obscures them — enlarge the rim or switch to an under-rim'):verdict(true,'The frame clears the eyes, so the eye shape is fully visible'))+' <span class="hint">Anime-style female faces have large eyes and low ears, so the frames easily catch on the eyes.</span>';}
  allIn(h,draw);draw();};
P.p4_pose=function(h){var W=540,H=460;
  function draw(){var tilt=rv(h,'tilt'),turn=rv(h,'turn');var s=svgOf(h,W,H);bg(s,W,H);var cx=270;var g=el('g',{transform:'rotate('+(-tilt*0.5)+' '+cx+' 330)'},s);
    var sw=170-turn*1.6,ty=270;el('path',{d:'M'+P2(cx-sw,ty+tilt*2.2)+' Q'+P2(cx,ty-30)+' '+P2(cx+sw,ty-tilt*2.2)+' L'+P2(cx+sw-10,460)+' L'+P2(cx-sw+10,460)+'Z',fill:'#e9e4f4',stroke:FC.ink,'stroke-width':2.4},g);
    pth(g,'M'+P2(cx+turn*1.2,ty-8)+' L'+P2(cx+turn*2.2,460),{stroke:FC.guide,dash:'6 4',w:2});
    el('ellipse',{cx:cx-sw+12,cy:ty+tilt*2.2+28,rx:26,ry:36,fill:'none',stroke:'rgba(224,51,127,.6)','stroke-width':1.8},g);el('ellipse',{cx:cx+sw-12,cy:ty-tilt*2.2+28,rx:26,ry:36,fill:'none',stroke:'rgba(224,51,127,.6)','stroke-width':1.8},g);
    el('rect',{x:cx-22,y:200,width:44,height:70,fill:FC.skin,stroke:FC.ink,'stroke-width':2},s);faceFront(s,{sex:'m',cx:cx,top:20,H:220,hairCol:'#3a3a44'});
    var stiff=Math.max(0,100-tilt*6-turn*2.5);out(h).innerHTML='Shoulder tilt <b>'+tilt+'°</b> · body twist <b>'+turn+'</b> → Hardness index <b>'+f2(stiff,0)+'</b> (example calculation: 100 − tilt×6 − twist×2.5). '+(stiff>70?verdict(false,'Both the face and body are frontal, so it looks stiff like an ID photo'):stiff<25?verdict(false,'Twisted too much, the face and body look disconnected.'):verdict(true,'The face is frontal while the area below the neck is slightly angled — looks natural'));}
  allIn(h,draw);draw();};
P.p4_check=function(h){var W=540,H=440;
  function draw(){var bk=rv(h,'back')/100,cu=rv(h,'chin');var s=svgOf(h,W,H);bg(s,W,H);var G=faceSide(s,{sex:'m',cx:290,cy:180,r:118,back:bk,chinUp:cu});
    el('circle',{cx:G.cx+0.02*G.r,cy:G.cy-0.08*G.r,r:G.r*1.02,fill:'none',stroke:FC.guide,'stroke-width':1.6,'stroke-dasharray':'6 4'},s);
    var bulge=bk>0.25,jut=cu>-3&&cu<6;out(h).innerHTML='Bulging back of the head <b>'+f2(bk*100,0)+'%</b> · Jaw angle <b>'+cu+'°</b>('+(cu<0?'Pull':cu>0?'Raise':'Front')+'). '+(bulge?verdict(false,'The back of the head extends outside the head-size circle (dotted line), making the head look heavy and dull'):verdict(true,'The back of the head is inside the circle'))+' · '+(jut?'In drawings with a slimmed neck, the chin tends to look like it protrudes forward at this angle — try pulling the chin back (−8° or less) or raising it significantly (10° or more).':verdict(true,'Changed the chin direction to reduce the protruding feeling'));}
  allIn(h,draw);draw();};
/* ===================== 5부 AI와 얼굴 ===================== */
var FQ={sex:[['','— Gender —'],['f','woman'],['m','man']],shape:[['','— Outline —'],['round','soft rounded jaw, cheeks fullest at mouth level'],['oval','slim oval face, cheeks fullest above mouth level'],['angular','defined angular jaw, square chin tip']],
 eyes:[['','— Eyes —'],['big','large round eyes (height ≈ width), eyes spaced slightly more than one eye width apart'],['almond','narrow almond eyes (height ≈ half the width), eyes spaced one eye width apart']],
 parts:[['','— Part heights —'],['std','upper eyelids at half the head height, nose bottom one quarter above the chin'],['low','facial features placed slightly lower than standard'],['long','features placed high (long midface)']],
 view:[['','— Angle —'],['front','front view, body turned slightly'],['three','three-quarter view'],['side','side profile facing left, neck tilted forward about five degrees']],
 age:[['','— Age · Forbidden —'],['adult','an adult in their late twenties with adult proportions; not childlike, no school uniform']]};
function faceForm(host,onchange){var form=document.createElement('div');form.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px 14px;width:100%';host.appendChild(form);
  var lab={sex:'Gender cues',shape:'Outline',eyes:'Eye shape and spacing',parts:'Region height',view:'Angle',age:'Age · Forbidden'};
  Object.keys(FQ).forEach(function(k){var l=document.createElement('label');l.innerHTML=lab[k]+' <select name="'+k+'">'+FQ[k].map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>';}).join('')+'</select>';form.appendChild(l);});
  form.querySelectorAll('select').forEach(function(x){x.addEventListener('change',onchange);});
  return function(){var o={};Object.keys(FQ).forEach(function(k){o[k]=form.querySelector('[name='+k+']').value;});return o;};}
function facePrompt(o){var t=[],sc=0,miss=[],warn=[];var nm={sex:'Gender',shape:'Outline',eyes:'Eyes',parts:'Region height',view:'Angle',age:'Age · Forbidden'};
  Object.keys(FQ).forEach(function(k){if(o[k]){sc++;var v=FQ[k].filter(function(x){return x[0]===o[k];})[0][1];t.push(v);}else miss.push(nm[k]);});
  if(o.sex==='m'&&o.eyes==='big')warn.push('Male with large round eyes — easily reads as youthful or feminine.');
  if(o.sex==='f'&&o.shape==='angular')warn.push('Angular chin — unless intended, a female face will look stiff');
  if(o.parts==='long')warn.push('The middle face looks long and stretched');
  if(o.shape==='round'&&o.eyes==='big'&&o.parts==='low'&&o.age!=='adult')warn.push('Round cheeks + large eyes + low placement → leans toward looking younger. Enter an adult age');
  var text='Portrait of '+(o.sex==='m'?'a man':o.sex==='f'?'a woman':'a person')+'.\n'+t.slice(o.sex?1:0).map(function(x){return '- '+x;}).join('\n')+'\nNo text, no logos, not resembling any famous character.';
  return {text:text,score:sc,miss:miss,warn:warn};}
P.p5_prompt=function(h){h.innerHTML='';var get=faceForm(h,draw);var pb=document.createElement('div');pb.className='promptbox';pb.innerHTML='<b>Assembled face sentence</b><pre aria-live="polite"></pre><button type="button" class="btn">Copy</button>';h.appendChild(pb);
  pb.querySelector('button').addEventListener('click',function(){var t=pb.querySelector('pre').textContent;var b=this;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){b.textContent='Copied!';},function(){b.textContent='Select and copy it yourself';});});
  function draw(){var r=facePrompt(get());pb.querySelector('pre').textContent=r.text;out(h).innerHTML='Checklist <b>'+r.score+' / 6</b>'+(r.miss.length?' · Missing: '+r.miss.join(', '):' · Full')+(r.warn.length?'<br>'+r.warn.map(function(w){return verdict(false,w);}).join('<br>'):'');}
  draw();};
P.p5_turn=function(h){var W=620,H=300;
  function draw(){var ang=rv(h,'ang'),keep=rv(h,'keep');var s=svgOf(h,W,H);bg(s,W,H);var HH=180,top=50,base=top+HH*0.5;
    faceFront(s,{sex:'f',cx:100,top:top,H:HH,hairCol:'#1E1B22'});
    var t=ang/90,cx2=290,drift=keep?0:t*0.08;var g=el('g',{},s);faceFront(g,{sex:'f',cx:cx2,top:top,H:HH,eyelid:0.5-drift,hairCol:'#1E1B22',gap:1.1*(1-t*0.5)});
    g.setAttribute('transform','translate('+(cx2)+',0) scale('+(1-t*0.35)+',1) translate('+(-cx2)+',0)');
    var r=HH/1.8;faceSide(s,{sex:'f',cx:480,cy:top+r,r:r});
    hline(s,10,600,base,'',FC.guide);ktxt(s,600,base-8,'1/2 line',{size:12,anchor:'end',fill:FC.guide,weight:'bold'});
    ktxt(s,100,H-12,'Front',{size:12.5,anchor:'middle'});ktxt(s,290,H-12,ang+'° turn',{size:12.5,anchor:'middle'});ktxt(s,480,H-12,'Side',{size:12.5,anchor:'middle'});
    var e=base-drift*HH;out(h).innerHTML='Rotation angle <b>'+ang+'°</b> · upper eyelid height of the middle face <b>'+f2((e-top)/HH*24,1)+'</b> / 24. '+(keep||ang===0?verdict(true,'In front, three-quarter, and side views, the upper eyelid sits on the 1/2 line — it reads as the same person'):verdict(false,'The more it turns, the more the eyes shift upward and it looks like a different person from the front — draw the 1/2 line first at each angle'));}
  allIn(h,draw);draw();};
P.p5_mask=function(h){var W=300,H=450;var cv=canvasOf(h,W,H,340),ctx=cv.getContext('2d');var K=W/512;
  function draw(){var mw=rv(h,'mw'),mh=rv(h,'mh'),my=rv(h,'my');ctx.fillStyle='#fbfcfd';ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#F8E3D3';ctx.strokeStyle='#2a2230';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(256*K,190*K,95*K,120*K,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#1E1B22';ctx.beginPath();ctx.ellipse(256*K,150*K,110*K,90*K,0,Math.PI,0);ctx.fill();
    ctx.fillRect(146*K,150*K,20*K,180*K);ctx.fillRect(346*K,150*K,20*K,180*K);ctx.fillStyle='#4a3b5c';[[220,200],[292,200]].forEach(function(p){ctx.beginPath();ctx.ellipse(p[0]*K,p[1]*K,14*K,17*K,0,0,7);ctx.fill();});
    ctx.strokeStyle='#2a2230';ctx.beginPath();ctx.moveTo(240*K,262*K);ctx.quadraticCurveTo(256*K,270*K,272*K,262*K);ctx.stroke();ctx.fillStyle='#34363F';ctx.fillRect(150*K,330*K,212*K,440*K);ctx.fillStyle='#F8E3D3';ctx.fillRect(236*K,300*K,40*K,40*K);
    var mx=256-mw/2;ctx.fillStyle='rgba(232,115,26,.28)';ctx.fillRect(mx*K,my*K,mw*K,mh*K);ctx.strokeStyle='#e8731a';ctx.setLineDash([6,4]);ctx.strokeRect(mx*K,my*K,mw*K,mh*K);ctx.setLineDash([]);
    var ratio=mw*mh/393216*100;var hair=my<150,neck=my+mh>320,small=mw<130||mh<60||my>185||my+mh<215;
    out(h).innerHTML='Occluded area '+mw+' × '+mh+' = '+(mw*mh).toLocaleString()+' ÷ 393,216(512×768) = <b>'+f2(ratio,1)+'%</b>'+(hair?' · '+verdict(false,'Hair coverage changes the head shape'):'')+(neck?' · '+verdict(false,'Covering the neck and collar changes the neck\'s appearance'):'')+(small?' · '+verdict(false,'One eye or the mouth is outside the area, so the edited and unedited parts look separate.'):'')+(!hair&&!neck&&!small?' · '+verdict(true,'Only redraw the eyes, nose, and mouth.'):'');}
  allIn(h,draw);draw();};
var STYF={anime:[1,0.15,'Anime style','Eye height:width 1:1, nose as a single light-catching point, lip contour omitted'],semireal:[0.75,0.4,'Semi-realistic','Eyes 1:1.5, nose with a nose-bridge line and shadow, slight lip contour'],photo:[0.5,0.8,'Realistic style','Eyes 1:2, nose with planes and shadow, lip contour as is']};
P.p5_style=function(h){var W=560,H=340,sty='anime';seg2(h,function(v){sty=v;draw();});
  function draw(){var p=STYF[sty];var s=svgOf(h,W,H);bg(s,W,H);faceFront(s,{sex:'f',cx:150,top:30,H:280,eyeRatio:0.92*p[0]+0.0,ew:0.44*140*(0.8+0.2*p[0]),hairCol:'#D8C09A'});faceSide(s,{sex:'f',cx:430,cy:150,r:105,lip:p[1]});
    out(h).innerHTML='<b>'+p[2]+'</b>: '+p[3]+'. Height standards such as upper eyelid at 1/2 and nose base at 1/4 <b>stay the same regardless of art style</b>; what changes is the eye shape and the amount of nose and lip expression.';}
  draw();};
/* ===================== 6부 진단 ===================== */
var CHECK6=['① Big frame (circle · pawn · side box)','② Height reference lines (1/2 · 1/4 · three intervals)','③ Eye boxes · spacing','④ Nose · mouth · ear positions','⑤ Connect neck · shoulders'];
var FAIL6=[2,1,0,0,0,4,2,3];var FAILWHY6=['The space between the eyes is narrower than one eye.','The region is pushed upward, making the middle face look long.','The pawn is drawn too long, making the chin pointy.','The back of the head bulges outside the head-size circle.','This is the angle at which the chin appears to jut forward.','Head and neck connected with straight lines, looking stiff like a doll.','The glasses frame crosses the pupils.','Large lip contours were added to the anime-style side profile.'];
P.p6_check=function(h){var c=ctl(h),sel=c.querySelector('select');h.innerHTML='';var list=document.createElement('div');list.style.cssText='display:flex;flex-direction:column;gap:6px';h.appendChild(list);var done=0;
  function build(){list.innerHTML='';done=0;CHECK6.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.className='btn';b.style.textAlign='left';b.textContent=t;b.addEventListener('click',function(){press(i,b);});list.appendChild(b);});out(h).innerHTML='Try pressing the checklist <b>from the top</b>.';}
  function press(i,b){var f=+sel.value,at=FAIL6[f];if(done>=99)return;if(i!==done){out(h).innerHTML='In order! First <b>'+CHECK6[done]+'</b>. Work from the big frame down to small parts, in order.';return;}
    if(i<at){b.style.borderColor=C.green;b.style.background='#ecf7ef';b.textContent=CHECK6[i]+' — passes';done++;out(h).innerHTML=CHECK6[i]+' Passed. Moving on to the next item.';}
    else{b.style.borderColor=C.red;b.style.background='#fdeceb';b.textContent=CHECK6[i]+' — catches here';done=99;out(h).innerHTML='<b>'+CHECK6[i]+'</b> was where it first caught: '+FAILWHY6[f]+' Failure card f below'+(f+1)+'See the fixed pieces at ';}}
  sel.addEventListener('change',build);build();};

/* ===================== 실전 연습장 ===================== */
function practice(){var root=document.getElementById('practice');if(!root)return;var tabs=root.querySelectorAll('.tabs button'),scenes=root.querySelectorAll('.scene');
  function show(id){tabs.forEach(function(b){b.classList.toggle('on',b.dataset.t===id);});scenes.forEach(function(s){s.classList.toggle('on',s.id===id);});if(history.replaceState)history.replaceState(null,'','#'+id);}
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);});});var hsh=(location.hash||'').slice(1);show([].some.call(scenes,function(s){return s.id===hsh;})?hsh:'bench');
  bench();swap();workshop();desk();}
function wire(S,f){S.querySelectorAll('.ctrl input,.ctrl select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function bench(){var S=document.getElementById('bench');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false;
  function upd(e){if(e)touched=true;var sex=q('sex').value,eye=+q('eye').value/100,nose=+q('nose').value/100,gap=+q('gap').value/100,mouth=+q('mouth').value/100;
    var tN=sex==='f'?0.25:0.27,tM=sex==='f'?0.5:1/3,tG=sex==='f'?1.1:1;
    var okE=Math.abs(eye-0.5)<=0.02,okN=Math.abs(nose-tN)<=0.02,okG=Math.abs(gap-tG)<=0.1,okM=Math.abs(mouth-tM)<=0.06;
    board(S.querySelector('.board'),[['Upper eyelid',f2(eye*24,1)+' / 24',okE],['Under the nose (from the chin)',f2(nose*24,1)+' / 24',okN],['Space between eyes',f2(gap,2)+' eyes',okG],['Mouth position',f2(mouth*100,0)+'%',okM]]);
    var s=el('svg',{viewBox:'0 0 430 330',role:'img','aria-label':'Proportion workbench face'});var g1=S.querySelector('.g1');g1.innerHTML='';g1.appendChild(s);el('rect',{x:0,y:0,width:430,height:330,fill:'#fbfcfd'},s);
    faceFront(s,{sex:sex,cx:175,top:20,H:290,eyelid:eye,nose:nose,gap:gap,mouth:mouth,guide:['eyelid','nose','mouth'],hairCol:sex==='f'?'#1E1B22':'#3a3a44'});
    var s2=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'Difference bars from the reference'});var g2=S.querySelector('.g2');g2.innerHTML='';g2.appendChild(s2);
    [['Eyelid',Math.abs(eye-0.5)/0.1],['Under the nose',Math.abs(nose-tN)/0.1],['Space between eyes',Math.abs(gap-tG)/0.6],['Mouth',Math.abs(mouth-tM)/0.3]].forEach(function(b,i){var v=clamp(b[1],0,1);el('rect',{x:90,y:20+i*42,width:Math.max(4,240*v),height:24,rx:5,fill:v<0.25?C.green:C.orange},s2);ktxt(s2,84,37+i*42,b[0],{size:12.5,anchor:'end',fill:C.ink});});
    ktxt(s2,90,192,'The shorter the bar, the closer to the reference',{size:11.5});
    var M=[sex==='f'&&okE&&okN,sex==='m'&&okE&&okN&&okM,okG&&(sex==='f'?gap>=1:true)&&okE];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','Doctor',(sex==='f'?'Female standard':'Male reference')+': Upper eyelid 12, nose base to chin '+f2(tN*24,1)+', mouth at nose base–chin '+(sex==='f'?'Middle':'Nose-side 1/3')+'.'],['haru','e10','Assistant','Current eyelid '+f2(eye*24,1)+', nose base '+f2(nose*24,1)+'is it. '+(okE&&okN?'Both reference lines are correct!':'Let\'s line up the reference lines first.')],['fruitfly','e09','Fruit fly',okG?'The space between the eyes is fine too.':'The space between the eyes '+(gap<tG?'Like eyes squeezed close together':'Like eyes pushed outward by being too wide')+' looks like.']]);}
  wire(S,upd);upd();}
var SWAP_T={fs:['Female front view',{shape:'circle',eye:'1',ear:'low',neck:'thin'}],ms:['Male front view',{shape:'shogi',eye:'2',ear:'high',neck:'thick'}],fp:['Female side profile',{shape:'circle',eye:'1',ear:'mid',neck:'thin'}],mp:['Male side profile',{shape:'shogi',eye:'2',ear:'back',neck:'thick'}]};
function swap(){var S=document.getElementById('swap');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false,hit={};
  function upd(e){if(e)touched=true;var tk=q('target').value,T=SWAP_T[tk][1];var o={shape:q('shape').value,eye:q('eye').value,ear:q('ear').value,neck:q('neck').value};
    var front=tk==='fs'||tk==='ms';var earOk=front?(T.ear===o.ear):(T.ear===o.ear);var ok={shape:o.shape===T.shape,eye:o.eye===T.eye,ear:earOk,neck:o.neck===T.neck};var n=Object.keys(ok).filter(function(k){return ok[k];}).length;
    if(n===4&&touched)hit[tk]=1;
    board(S.querySelector('.board'),[['Outline',o.shape==='circle'?'Carve from a circle':'Circle + pawn',ok.shape],['Eye height:width',o.eye==='1'?'1:1':'1:2',ok.eye],['Ear',{low:'Eye center to nose',high:'Eyelid~nose tip',mid:'Slightly behind the 1/2 point',back:'Well behind the 1/2 point'}[o.ear],ok.ear],['Neck',o.neck==='thin'?'Thin':'Bold',ok.neck]]);
    var sex=o.shape==='circle'?'f':'m';var s=el('svg',{viewBox:'0 0 360 330',role:'img','aria-label':'Gender swap result'});var g1=S.querySelector('.g1');g1.innerHTML='';g1.appendChild(s);el('rect',{x:0,y:0,width:360,height:330,fill:'#fbfcfd'},s);
    if(front){var Gf=faceGeo({sex:sex,cx:180,top:20,H:280});faceFront(s,{sex:sex,cx:180,top:20,H:280,eyeRatio:o.eye==='1'?0.92:0.48,neck:true,neckW:o.neck==='thin'?24:38,earTop:o.ear==='low'?Gf.eyelid+18:Gf.eyelid,earBot:o.ear==='low'?Gf.nose-4:Gf.nose-8});}
    else faceSide(s,{sex:sex,cx:200,cy:140,r:100,earX:{low:0.55,mid:0.55,high:0.66,back:0.68}[o.ear],neckW:o.neck==='thin'?0.25:0.5});
    var s2=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'Four goals'});var g2=S.querySelector('.g2');g2.innerHTML='';g2.appendChild(s2);
    Object.keys(SWAP_T).forEach(function(k,i){el('rect',{x:16+i*86,y:40,width:78,height:90,rx:8,fill:hit[k]?'#e8f6ec':'#f2f4f7',stroke:hit[k]?C.green:'#d5dbe2'},s2);ktxt(s2,55+i*86,90,SWAP_T[k][0]+(hit[k]?' ✓':''),{size:11.5,anchor:'middle',fill:C.ink});});
    var M=[!!hit.ms,!!hit.fp,Object.keys(hit).length===4];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','Doctor','Goal: '+SWAP_T[tk][0]+'. Correct items '+n+' / 4.'],['sia','e10','Sia',ok.ear?'The ear position is correct.':front?'In front view, the male ear sits higher (from the eyelid to the nose tip).':'In profile, the male ear sits further back.'],['jupanbot','e16','AbaBot',n===4?'Complete! All four male/female signals are correct!':'It seems you can\'t just change the eyes…']]);}
  wire(S,upd);upd();}
function workshop(){var S=document.getElementById('workshop');if(!S)return;var touched=false;var get=faceForm(S.querySelector('.ow'),function(){touched=true;upd();});var job=S.querySelector('[name=job]');job.addEventListener('change',function(){touched=true;upd();});
  function upd(){var o=get();var r=facePrompt(o);S.querySelector('.g1 pre').textContent=r.text;var need={sheet:['parts','eyes'],turn:['view','parts'],goods:['age','shape']}[job.value];var jobOk=need.every(function(k){return o[k];});
    board(S.querySelector('.board'),[['Checklist',r.score+' / 6',r.score===6],['Matches the requested situation',jobOk?'Correct':'Insufficient',jobOk],['Conflict warning',r.warn.length+'items',r.warn.length===0],['Age notation',o.age?'Explicitly adult':'None',!!o.age]]);
    var s=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'Checklist bar'});var g2=S.querySelector('.g2');g2.innerHTML='';g2.appendChild(s);['Gender','Outline','Eyes','Region height','Angle','Age'].forEach(function(t,i){var ok=[o.sex,o.shape,o.eyes,o.parts,o.view,o.age][i];el('rect',{x:76,y:14+i*30,width:ok?260:40,height:20,rx:4,fill:ok?C.teal:'#e3e8ee'},s);ktxt(s,70,29+i*30,t,{size:12.5,anchor:'end',fill:C.ink});});
    var M=[r.score===6&&r.warn.length===0,o.sex==='m'&&o.shape==='angular'&&o.eyes==='almond'&&o.view==='side',o.sex==='f'&&o.shape==='round'&&o.eyes==='big'&&o.age==='adult'];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','Doctor','Requested situation: '+job.options[job.selectedIndex].text+'. '+(jobOk?'Contains the necessary pieces.':'A piece essential to this situation is missing.')],['haru','e10','Assistant','Checklist '+r.score+' / 6'+(r.miss.length?', Missing: '+r.miss.join(', '):'!')],['fruitfly','e09','Fruit fly',r.warn.length?r.warn[0]:'No conflicts. The sentences agree with each other.']]);}
  var cp=S.querySelector('.copy');if(cp)cp.addEventListener('click',function(){var t=S.querySelector('.g1 pre').textContent;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){cp.textContent='Copied!';},function(){cp.textContent='Select and copy it yourself';});});upd();}
var DESK_CA=['Narrow space between eyes','Region pushed upward','The pawn is long','Bulging back of the head','Chin protrusion angle','Neck connected with a straight line','Glasses frame covers the eyes','Excessive lip relief'];
var DESK_SYM=['Both eyes crowd toward the center, making it look like strabismus','The forehead is narrow and the eye-to-nose distance is long, so the face looks stretched out','The male face has a pointed chin and is excessively long.','In profile, the head bulges far back and looks clumsy','Thin neck in profile, yet the chin looks like it protrudes forward','In profile, the head and neck join in a bent straight line, looking doll-like','With glasses on, the frame line runs right through the center of the pupils','The mouth area of the anime-style female side profile bulges forward'];
function desk(){var S=document.getElementById('desk');if(!S)return;var CA=DESK_CA,SYM=DESK_SYM;
  var cur=0,streak=0,seen={},wrong=0,right=0,touched=false;var r=rng(Date.now()%9999+1);
  function next(){cur=Math.floor(r()*8);S.querySelector('.sym').textContent='Symptom: '+SYM[cur];var o=S.querySelector('.deskopts');o.innerHTML='';
    var opts=[cur];while(opts.length<4){var k=Math.floor(r()*8);if(opts.indexOf(k)<0)opts.push(k);}opts.sort(function(){return r()-.5;});
    opts.forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=CA[k];b.addEventListener('click',function(){touched=true;if(k===cur){streak++;right++;seen[cur]=1;b.classList.add('ok');setTimeout(next,500);}else{streak=0;wrong++;b.classList.add('no');}upd();});o.appendChild(b);});}
  function upd(){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['Consecutive correct',streak,streak>=3],['Types guessed correctly',n+' / 8',n===8],['Hit',right,right>0],['Incorrect',wrong,wrong===0]]);
    var M=[streak>=3,n===8,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    var s=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'Failure types guessed correctly'});var g=S.querySelector('.g2');g.innerHTML='';g.appendChild(s);CA.forEach(function(t,i){el('rect',{x:16+(i%4)*86,y:20+Math.floor(i/4)*90,width:78,height:70,rx:8,fill:seen[i]?'#e8f6ec':'#f2f4f7',stroke:seen[i]?C.green:'#d5dbe2'},s);ktxt(s,55+(i%4)*86,60+Math.floor(i/4)*90,'f'+(i+1)+(seen[i]?' ✓':''),{size:14,anchor:'middle',fill:C.ink});});
    say(S.querySelector('.talk'),[['doctor','e10','Doctor','Order: overall shape → height guidelines → eye box → nose, mouth, ears → neck and shoulders.'],['haru','e10','Assistant','Streak '+streak+'items, correct type '+n+' / 8 it is.'],['x2','e09','Evaluation panel X2',wrong?'Review what you got wrong on the Part 6 failure cards.':'Nothing is wrong yet!']]);}
  next();upd();}
/* 프롬프트 복사 버튼(직접 만들기 실습) */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.promptbox .copy');if(!b||b.closest('#workshop'))return;var pre=b.parentNode.querySelector('pre');if(!pre)return;var t=pre.textContent;
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){b.textContent='Copied!';},function(){b.textContent='Select and copy it yourself';});else b.textContent='Select and copy it yourself';});
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);var LG=(document.documentElement.lang||'ko').slice(0,2);function tx(o){o=o||{};return o[LG]||o.en||o.ko||'';}
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='Find the concept (e.g., shadow, wrinkle, intensity)';inp.setAttribute('aria-label','Knowledge index search');
  var TY={Concept:'Concept',Method:'Method',Analogy:'Analogy',Application:'Usage',OpenQuestion:'Open question'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(n.label.ko+' '+n.label.en+' '+tx(n.label)+' '+tx(n.definition)).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?tx(m.label):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+tx(n.label)+'</b><span class="muted">'+(tx(n.label)===n.label.en?'':n.label.en)+'</span><div>'+tx(n.definition)+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">Neighbors: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+n.anchor+'">Go to explanation →</a></div>';}).join('');}
  inp.addEventListener('input',render);render();var ex=document.getElementById('export-mount');if(!ex)return;
  ex.innerHTML='<div class="exp-btns"><button class="btn" data-x="json">kg.json</button><button class="btn" data-x="ld">JSON-LD</button><button class="btn" data-x="ttl">Turtle (Protégé)</button><button class="btn" data-x="csv">CSV (Neo4j·Gephi)</button><button class="btn" data-x="bib">BibTeX</button><button class="btn" data-x="ris">RIS</button></div>';
  function dl(name,text,type){var b=new Blob([text],{type:type||'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
  var base=K.page;var refs=JSON.parse((document.getElementById('refs-csl')||{textContent:'[]'}).textContent);
  ex.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var x=b.getAttribute('data-x');
    if(x==='json')dl(base+'.kg.json',JSON.stringify(K,null,2),'application/json');
    if(x==='ld')dl(base+'.jsonld',document.getElementById('kg-ld').textContent,'application/ld+json');
    if(x==='ttl'){var t='@prefix lab: <urn:lab:> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n@prefix skos: <http://www.w3.org/2004/02/skos/core#> .\n\n';K.nodes.forEach(function(n){t+='<urn:'+n.id+'> a lab:'+n.type+' ;\n  skos:prefLabel "'+n.label.ko+'"@ko , "'+n.label.en+'"@en ;\n  rdfs:comment "'+n.definition.ko.replace(/"/g,'\\"')+'"@ko .\n\n';});K.edges.forEach(function(e){t+='<urn:'+e.s+'> lab:'+e.p+' <urn:'+e.o+'> .\n';});dl(base+'.ttl',t,'text/turtle');}
    if(x==='csv'){var c='id,type,label_ko,label_en,anchor\n'+K.nodes.map(function(n){return [n.id,n.type,n.label.ko,n.label.en,n.page+n.anchor].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');}).join('\n');c+='\n\nsource,relation,target\n'+K.edges.map(function(e){return [e.s,e.p,e.o].join(',');}).join('\n');dl(base+'.csv',c,'text/csv');}
    if(x==='bib')dl(base+'.bib',refs.map(function(r){return '@misc{'+r.id+',\n  title = {'+r.title+'},\n  author = {'+r.author+'},\n  note = {'+(r.note||'')+'},\n  year = {'+r.year+'}\n}';}).join('\n\n'));
    if(x==='ris')dl(base+'.ris',refs.map(function(r){return 'TY  - GEN\nTI  - '+r.title+'\nAU  - '+r.author+'\nPY  - '+r.year+'\nN1  - '+(r.note||'')+'\nER  - ';}).join('\n'));});});}

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='Failed to load the experiment.';if(window.console)console.warn(k,e);}}});
  document.querySelectorAll('.quiz').forEach(quiz);kg();practice();
  var pr=document.getElementById('prog');if(pr)window.addEventListener('scroll',function(){var d=document.documentElement;pr.style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%';},{passive:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* ---------- 외국어판: 그림 안 글자가 상자·옆 글자·그림 밖으로 넘치면 글자 크기만 줄인다 ---------- */
(function(){
  var T=0;
  function bb(e){try{return e.getBBox();}catch(x){return null;}}
  function shrink(t,k){var b=+t.dataset.fs0||parseFloat(getComputedStyle(t).fontSize)||12;t.dataset.fs0=b;var c=parseFloat(t.style.fontSize)||b;t.style.fontSize=Math.max(b*0.55,c*k).toFixed(2)+'px';}
  function one(svg){
    var vb=svg.viewBox&&svg.viewBox.baseVal;if(!vb||!vb.width||!svg.getClientRects().length)return;
    var ts=[].slice.call(svg.querySelectorAll('text')).filter(function(t){return !t.closest('[transform],defs')&&t.textContent.trim().length>1;});if(!ts.length)return;
    var rs=[].slice.call(svg.querySelectorAll('rect')).filter(function(r){return !r.closest('[transform],defs');}).map(bb).filter(function(r){return r&&r.width>24&&r.height>12&&r.height<90&&r.width<vb.width*0.8;});
    ts.forEach(function(t){t.style.fontSize='';
      var b=bb(t);if(!b||!b.width)return;
      var L=vb.x+2,R=vb.x+vb.width-2,an=getComputedStyle(t).textAnchor,x=an==='middle'?b.x+b.width/2:an==='end'?b.x+b.width:b.x;
      var room=an==='middle'?2*Math.min(x-L,R-x):an==='end'?x-L:R-x;if(room>20&&b.width>room)shrink(t,room/b.width);
      b=bb(t);var cy=b.y+b.height/2;
      rs.forEach(function(r){if(cy<r.y||cy>r.y+r.height||x<r.x-1||x>r.x+r.width+1)return;if(an!=='middle'&&b.width>r.width*2.2)return;
        var w=an==='middle'?2*Math.min(x-r.x,r.x+r.width-x)-4:an==='end'?x-r.x-3:r.x+r.width-x-3;
        if(w>r.width*0.5&&b.width>w){shrink(t,w/b.width);b=bb(t);}});
    });
    for(var n=0;n<3;n++){var B=ts.map(bb),hit=false;
      for(var i=0;i<ts.length;i++)for(var j=i+1;j<ts.length;j++){var p=B[i],q=B[j];if(!p||!q)continue;
        var oy=Math.min(p.y+p.height,q.y+q.height)-Math.max(p.y,q.y),ox=Math.min(p.x+p.width,q.x+q.width)-Math.max(p.x,q.x);
        if(oy>Math.min(p.height,q.height)*0.5&&ox>-4&&ox<Math.min(p.width,q.width)*0.9){var k=Math.max(0.7,1-(ox+6)/(p.width+q.width));shrink(ts[i],k);shrink(ts[j],k);B[i]=bb(ts[i]);B[j]=bb(ts[j]);hit=true;}}
      if(!hit)break;}
  }
  function run(){T=0;document.querySelectorAll('svg[viewBox]').forEach(function(s){if(s.querySelector('text'))one(s);});}
  function ask(){if(!T)T=requestAnimationFrame(run);}
  ['input','change','click'].forEach(function(e){document.addEventListener(e,ask);});
  window.addEventListener('load',function(){ask();setTimeout(ask,400);});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ask);
  if('IntersectionObserver' in window)document.addEventListener('DOMContentLoaded',function(){var o=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;}))ask();});document.querySelectorAll('.panel,.scene').forEach(function(p){o.observe(p);});});
})();
