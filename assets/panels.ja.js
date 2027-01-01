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
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'実験の絵: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','実験の絵: '+noteOf(h));h.appendChild(c);return c;}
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
    var lab={hair:'髪の生え際',eyelid:'上まぶた',nose:'鼻の下',mouth:'口',brow:'眉'};L.forEach(function(k){var y=k==='brow'?G.browY:G[k];hline(s,gx1+30,gx2,y,lab[k],k==='mouth'||k==='hair'?FC.guide2:FC.guide,true);});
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
  if(o.guide){var x1=F-0.42*r,x2=cx+r*1.25;var lab={hair:'髪の生え際',brow:'眉',eyelid:'上まぶた',nose:'鼻の下',mouth:'口'};(o.guide===true?['eyelid','nose']:o.guide).forEach(function(k){hline(s,x1,x2,G[k],lab[k],k==='brow'||k==='hair'?FC.guide2:FC.guide,true);});}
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
    var e24=e*24,n24=n*24;out(h).innerHTML='頭の高さ24で見ると上まぶたは上から <b>'+f2(e24,1)+'</b>、鼻の下はあごから <b>'+f2(n24,1)+'</b>です。'+
      verdict(Math.abs(e-0.5)<0.021,Math.abs(e-0.5)<0.021?'まぶたが中央(12)':'まぶたが '+(e<0.5?'上へ':'下へ')+' 偏り — 額が '+(e<0.5?'狭い':'広く')+' 見えます')+' · '+
      verdict(Math.abs(n-0.25)<0.021,Math.abs(n-0.25)<0.021?'鼻の下はあごから1/4(6)':'鼻の下が1/4からずれています — 顔の下側が '+(n>0.25?'短い':'長く')+' 見えます');}
  allIn(h,draw);draw();};
P.p1_shave=function(h){var W=520,H=420;
  function draw(){var cb=rv(h,'cheek')/100,k=rv(h,'shave')/100;var s=svgOf(h,W,H);bg(s,W,H);
    el('circle',{cx:260,cy:210,r:170,fill:'rgba(224,51,127,.10)',stroke:'#d0d6de','stroke-width':1.5},s);
    var G=faceFront(s,{sex:'f',cx:260,top:40,H:340,cheek:cb,shave:k});
    var bulge=G.cy+G.R*(0.42+cb*0.6);hline(s,60,470,G.mouth,'口の高さ',FC.guide2,true);el('circle',{cx:260-G.xw-2,cy:bulge,r:7,fill:FC.hot,stroke:'#fff','stroke-width':2},s);el('circle',{cx:260+G.xw+2,cy:bulge,r:7,fill:FC.hot,stroke:'#fff','stroke-width':2},s);
    var rel=(bulge-G.mouth)/G.H;var lab=rel>0.03?'丸くあどけない印象':rel<-0.05?'細面で大人っぽい印象':'中間 — 基本の顔';
    out(h).innerHTML='頬がもっとも膨らんでいる所（オレンジの点）が口の高さより <b>'+(rel>=0?'下へ ':'上へ ')+f2(Math.abs(rel)*100,1)+'%</b> → <b>'+lab+'</b>。円の左右を削った厚み(ピンク):目〜鼻の高さで <b>'+f2((1-k)*100,0)+'%</b>. '+(k>0.9?verdict(false,'削りが足りず顔が平たく見えます'):k<0.78?verdict(false,'削りすぎて頬がこけて見えます'):verdict(true,'削った厚みが適切です'))+' <span class="hint">同じ20代の成人でも、頬の位置だけで印象が変わります。</span>';}
  allIn(h,draw);draw();};
P.p1_eyes=function(h){var W=520,H=400,tilt=0;seg2(h,function(v){tilt=+v;draw();});
  function draw(){var gap=rv(h,'gap')/100;var s=svgOf(h,W,H);bg(s,W,H);var G=faceFront(s,{sex:'f',cx:260,top:30,H:340,gap:gap,tilt:tilt,hairCol:'#D8C09A'});
    var y=G.eyelid-4,ew=G.ew,eh=G.eh;var xs=[G.cx-G.half,G.eyes[0]-ew/2,G.eyes[0]+ew/2,G.eyes[1]-ew/2,G.eyes[1]+ew/2,G.cx+G.half];
    for(var i=0;i<5;i++){el('rect',{x:xs[i],y:y,width:Math.max(0,xs[i+1]-xs[i]),height:eh+8,fill:i%2?'none':'rgba(224,51,127,.12)',stroke:FC.guide,'stroke-width':1.4},s);}
    var side=(G.half*2-2*ew-G.gapPx)/2;out(h).innerHTML='目の幅を1とすると目の間 <b>'+f2(gap,2)+'</b>、目〜輪郭 <b>'+f2(side/ew,2)+'</b> (合計 '+f2(2+gap+2*side/ew,2)+'). '+
      (gap<0.95?verdict(false,'目の間が狭く中央に寄った目に見えます'):gap>1.45?verdict(false,'目の間が広すぎて顔の外側へ押し出されて見えます'):verdict(true,'目1つ分より少し広く — 適切です'))+' · 形: <b>'+(tilt>0?'吊り上がった目(外側の上の三角形を小さく削ります)':tilt<0?'垂れ目(内側の上の三角形を小さく削ります)':'基本の目')+'</b>';}
  onIn(pick(h,'[name=gap]'),draw);draw();};
P.p1_parts=function(h){var W=520,H=440;
  function draw(){var sh=rv(h,'shift')/1000,m=rv(h,'mouth')/100;var s=svgOf(h,W,H);bg(s,W,H);
    var G=faceFront(s,{sex:'f',cx:260,top:40,H:340,shift:sh,mouth:m,hairCol:'#D8C09A',guide:['eyelid','nose','mouth']});
    var midR=(G.nose-G.eyelid)/G.H,low=(G.chin-G.nose)/G.H;out(h).innerHTML='部位全体を <b>'+f2(sh*100,1)+'%</b> 下げ · 口は鼻の下〜あごの <b>'+f2(m*100,0)+'%</b> 地点。まぶた〜鼻の下 <b>'+f2(midR*100,1)+'%</b> / 鼻の下〜あご <b>'+f2(low*100,1)+'%</b>. '+
      (sh<0.008?'基準のまま — このままでも良いですが、中央が少し長く見えることがあります。':sh<=0.026?verdict(true,'少し下がり、顔が引き締まって見えます。'):verdict(false,'下げすぎてあごが短く額が広く見えます'))+' · '+(Math.abs(m-0.5)<=0.08?verdict(true,'口は鼻とあごの間のほぼ中央にあります'):verdict(false,m<0.5?'口が鼻にくっついています。':'口があごにくっついています。'));}
  allIn(h,draw);draw();};
/* ===================== 2부 정면 남성(박사) ===================== */
P.p2_shogi=function(h){var W=520,H=470;
  function draw(){var at=rv(h,'attach')/100,tip=rv(h,'tip')/100,cut=rv(h,'cut')/100;var s=svgOf(h,W,H);bg(s,W,H);var r=105;
    el('circle',{cx:260,cy:30+r,r:r,fill:'none',stroke:'#c7ced8','stroke-width':1.5,'stroke-dasharray':'4 4'},s);
    var G=faceFront(s,{sex:'m',cx:260,top:30,r:r,attach:at,tip:tip,cut:cut});
    var ratio=G.H/(2*G.xw);var bad=tip>1.0,shortF=ratio<1.45;
    out(h).innerHTML='顔の長さ ÷ 幅 = '+f2(G.H,0)+' ÷ '+f2(2*G.xw,0)+' = <b>'+f2(ratio,2)+'</b> · 駒を円の中心から <b>'+f2(at,2)+'r</b> の下に付ける · あごの先を切る <b>'+f2(cut*100,0)+'%</b>. '+
      (bad?verdict(false,'将棋の駒が長く、あごが尖っていてバランスが悪いです。'):shortF?verdict(false,'顔が短く男性らしい長い顔になりません'):verdict(true,'自然に長い顔'))+(cut>=0.5&&!bad?' · あごの先を広く切り落とし、角張った男性のあごにします。':'');}
  allIn(h,draw);draw();};
P.p2_thirds=function(h){var W=520,H=470;
  function draw(){var b=rv(h,'brow')/100,n=rv(h,'nose')/100;var s=svgOf(h,W,H);bg(s,W,H);var r=110,top=30;var G0=faceGeo({sex:'m',cx:250,top:top,r:r});var HH=G0.H,hair=top+HH*0.17;
    var by=top+HH*b,ny=top+HH*n;var G=faceFront(s,{sex:'m',cx:250,top:top,r:r,browY:by-4,nose:(G0.chin-ny)/HH,hairCol:'#3a3a44'});
    [[hair,'髪の生え際'],[by,'眉'],[ny,'鼻の下'],[G.chin,'あご']].forEach(function(q){hline(s,120,420,q[0],q[1],FC.guide,true);});
    var a=by-hair,bb=ny-by,c=G.chin-ny,mx=Math.max(a,bb,c),mn=Math.min(a,bb,c);var t=HH/26;
    out(h).innerHTML='頭の高さ26で見ると: 髪の生え際〜眉 <b>'+f2(a/t,1)+'</b> · 眉〜鼻の下 <b>'+f2(bb/t,1)+'</b> · 鼻の下〜あご <b>'+f2(c/t,1)+'</b>. '+((mx-mn)/t<=0.8?verdict(true,'3つの間隔が同じです — 整った顔'):bb>c?verdict(false,'中央が長く顔が間延びして見えます'):verdict(false,'間隔が揃っていません'));}
  allIn(h,draw);draw();};
P.p2_compare=function(h){var W=560,H=440,mode='both';seg2(h,function(v){mode=v;draw();});
  function draw(){var s=svgOf(h,W,H);bg(s,W,H);var HH=360,top=40;
    if(mode!=='m'){var F=faceFront(s,{sex:'f',cx:mode==='both'?150:280,top:top,H:HH,guide:mode==='f'?true:null});}
    if(mode!=='f'){var M=faceFront(s,{sex:'m',cx:mode==='both'?410:280,top:top,H:HH,guide:mode==='m'?true:null});}
    if(mode==='both'){var Fg=faceGeo({sex:'f',cx:150,top:top,H:HH}),Mg=faceGeo({sex:'m',cx:410,top:top,H:HH});[['eyelid','上まぶた'],['nose','鼻の下'],['mouth','口']].forEach(function(k,i){el('line',{x1:40,y1:Fg[k[0]],x2:270,y2:Fg[k[0]],stroke:FC.guide,'stroke-dasharray':'5 4'},s);el('line',{x1:290,y1:Mg[k[0]],x2:530,y2:Mg[k[0]],stroke:C.blue,'stroke-dasharray':'5 4'},s);ktxt(s,280,(Fg[k[0]]+Mg[k[0]])/2+4,k[1],{size:11.5,anchor:'middle',fill:C.ink});});}
    var Fg2=faceGeo({sex:'f',top:0,H:24}),Mg2=faceGeo({sex:'m',top:0,H:24});
    out(h).innerHTML='頭の高さ24基準 · 女: 鼻の下からあごの <b>'+f2(24-Fg2.nose,1)+'</b>、口はあごから <b>'+f2(24-Fg2.mouth,1)+'</b>、目の縦:横 <b>1:1</b>、目の間 <b>目1つ分より少し広く</b> · 男: 鼻の下 <b>'+f2(24-Mg2.nose,1)+'</b>(少し高めに)、口 <b>'+f2(24-Mg2.mouth,1)+'</b>(鼻側1/3)、目 <b>1:2</b>、目の間 <b>目1つ分</b>。上まぶたは両方とも <b>12(1/2)</b>。';}
  draw();};
P.p2_neck=function(h){var W=540,H=460,sex='m';seg2(h,function(v){sex=v;draw();});
  function draw(){var nk=rv(h,'neck')/100,tw=rv(h,'tri')/100;var s=svgOf(h,W,H);bg(s,W,H);var B=bustFront(s,{sex:sex,cx:270,top:30,H:180,neckW:nk,triW:tw,tri:true,chest:rv(h,'chest')});
    var okN=Math.abs(nk-1)<=0.15,okT=sex==='m'?tw>=2&&tw<=2.4:tw>=1.05&&tw<=1.3;
    out(h).innerHTML=(sex==='m'?'男性':'女性')+' · 首の幅 = '+(sex==='m'?'黒目の間':'目と目の間')+' × <b>'+f2(nk,2)+'</b> · 肩の三角形の幅 = 頭の幅 × <b>'+f2(tw,2)+'</b>. '+verdict(okN,okN?'首の太さが適切':nk<1?'首が細く頭が浮いて見えます':'首が太く鈍く見えます')+' · '+verdict(okT,okT?'肩幅が適切':(sex==='m'?'男性の肩は頭の幅のおよそ2倍':'女性の肩は頭よりわずかに広く'));}
  allIn(h,draw);draw();};
/* ===================== 3부 옆얼굴(시아·박사) ===================== */
P.p3_frame=function(h){var W=540,H=440,sex='f';seg2(h,function(v){sex=v;pick(h,'[name=rot]').value=0;draw();});
  function draw(){var rot=rv(h,'rot');var s=svgOf(h,W,H);bg(s,W,H);var cx=290,cy=190,r=125;
    if(sex==='f'){el('circle',{cx:cx,cy:cy,r:r,fill:'none',stroke:'#c7ced8','stroke-dasharray':'4 4'},s);pth(s,'M'+P2(cx-r,cy)+' L'+P2(cx-r,cy+0.8*r)+' L'+P2(cx-0.1*r,cy+0.62*r),{stroke:FC.guide,w:2.4,op:.7});}
    else{el('rect',{x:cx-r*1.02,y:cy-r,width:r*2.08,height:r*1.85,fill:'none',stroke:'#c7ced8','stroke-dasharray':'4 4'},s);pth(s,'M'+P2(cx-r,cy+0.05*r)+' L'+P2(cx-r*0.95,cy+0.95*r)+' L'+P2(cx+0.02*r,cy+0.74*r)+' L'+P2(cx+0.08*r,cy+0.05*r),{stroke:C.blue,w:2.2,op:.7});el('ellipse',{cx:cx+0.05*r,cy:cy-0.12*r,rx:r*1.02,ry:r*0.86,fill:'none',stroke:'#c7ced8','stroke-dasharray':'4 4'},s);}
    var G=faceSide(s,{sex:sex,cx:cx,cy:cy,r:r,eyeRot:rot,guide:['eyelid']});
    var t=G.eyeTri;el('line',{x1:t[0][0],y1:t[0][1]-30,x2:t[0][0],y2:t[0][1]+40,stroke:FC.guide2,'stroke-dasharray':'4 3'},s);
    var want=sex==='f'?10:20;out(h).innerHTML=(sex==='f'?'女性: 円 + L字、鼻先を尖らせる':'男性: 横に少し長い箱 + 傾いたカップ(あご) + 横に寝かせた卵(頭)')+' · 横顔の目は傾いたおにぎり型。眉の付け根から <b>'+rot+'°内側へ。'+verdict(Math.abs(rot-want)<=4,Math.abs(rot-want)<=4?'基準('+want+'°前後)に合う':rot<want?'傾きが足りず目が顔の前面に貼りついて平たく見えます':'傾けすぎて目が顔の中に沈んで見えます');}
  onIn(pick(h,'[name=rot]'),draw);draw();};
P.p3_ear=function(h){var W=540,H=440,sex='f';seg2(h,function(v){sex=v;draw();});
  function draw(){var ex=rv(h,'ear')/100;var s=svgOf(h,W,H);bg(s,W,H);var cx=290,cy=190,r=125;var G=faceSide(s,{sex:sex,cx:cx,cy:cy,r:r,earX:ex});
    el('line',{x1:G.front,y1:G.top-12,x2:G.front+G.W,y2:G.top-12,stroke:FC.guide2,'stroke-width':1.5},s);el('line',{x1:cx,y1:G.top-20,x2:cx,y2:G.chin,stroke:FC.guide2,'stroke-dasharray':'4 4'},s);ktxt(s,cx,G.top-24,'1/2',{size:12,anchor:'middle',fill:FC.guide2});
    el('line',{x1:G.earX,y1:G.top-20,x2:G.earX,y2:G.chin,stroke:FC.guide,'stroke-width':2},s);
    var d20=ex*20;var ok=sex==='f'?ex>=0.52&&ex<=0.6:ex>=0.62&&ex<=0.72;
    out(h).innerHTML='額から後頭部までを20とみると、耳の前側は額から<b>'+f2(d20,1)+'</b> ('+f2(ex*100,0)+'%). '+verdict(ok,ok?(sex==='f'?'1/2より少し後ろ — 女性の基準':'1/2よりかなり後ろ — 実際の人に近い男性の基準'):ex<0.5?'耳が1/2より前 — 顔が平たく後頭部が大きく見えます':'耳が後ろすぎ — 顔が細長く見えます');}
  onIn(pick(h,'[name=ear]'),draw);draw();};
P.p3_nose=function(h){var W=540,H=440,sex='m';seg2(h,function(v){sex=v;draw();});
  function draw(){var mid=rv(h,'mid')/100,lip=rv(h,'lip')/100;var s=svgOf(h,W,H);bg(s,W,H);var G=faceSide(s,{sex:sex,cx:300,cy:185,r:120,mid:mid,lip:lip,guide:sex==='m'?['hair','brow','nose']:['brow','nose']});
    hline(s,G.front-50,G.front+G.W*1.1,G.chin,'あご',FC.guide2,true);
    var a=G.nose-G.brow,b=G.chin-G.nose;var monkey=a>b*1.15,lipBad=sex==='f'?lip>0.45:false;
    out(h).innerHTML='眉〜鼻の下 : 鼻の下〜あご = <b>'+f2(a/b,2)+'</b> : 1 · 唇の起伏 <b>'+f2(lip*100,0)+'%</b>. '+(monkey?verdict(false,'中央が長く間延びした顔(サルの顔)に見えます'):verdict(true,'間隔が揃っています'))+' · '+(sex==='f'?(lipBad?verdict(false,'アニメ風の女性の横顔で唇の起伏が大きいと口元が突き出て見えます — 省略するか、あごを少し前に出して小さく'):verdict(true,'唇の起伏を小さく抑えたアニメ風の表現')):(lip<0.3?verdict(false,'男性は唇に起伏があるとセミリアル寄りになります'):verdict(true,'男性らしい唇の起伏')));}
  allIn(h,draw);draw();};
P.p3_neck=function(h){var W=540,H=460,sex='f';seg2(h,function(v){sex=v;draw();});
  function draw(){var ang=rv(h,'ang'),nw=rv(h,'nw')/100,cur=rv(h,'curve');var s=svgOf(h,W,H);bg(s,W,H);var G=faceSide(s,{sex:sex,cx:290,cy:160,r:110,neckAngle:ang,neckW:nw,curve:cur,scm:true});
    el('circle',{cx:G.cx,cy:G.cy,r:5,fill:FC.guide},s);var ok1=ang>=3&&ang<=8,want=sex==='f'?0.25:0.5,ok2=Math.abs(nw-want)<=0.05;
    out(h).innerHTML='首の傾き <b>'+ang+'°</b> · 首の幅 = 頭の幅 × <b>'+f2(nw,2)+'</b> · ピンクの帯は耳の後ろから鎖骨の中央へ下りる首の筋肉(胸鎖乳突筋)です。'+verdict(ok1,ok1?'5°前後に傾ける':ang<3?'まっすぐ直立して気をつけをした人形のようです':'うつむけすぎて猫背のように見えます')+' · '+verdict(ok2,ok2?(sex==='f'?'頭の幅の1/4':'頭の幅の1/2'):'首の太さが基準('+(sex==='f'?'1/4':'1/2')+')と異なります')+' · '+(cur?verdict(true,'頭と首を曲線でつなぐ'):verdict(false,'曲線なしでつなぐと人形のように硬いです'));}
  allIn(h,draw);draw();};
/* ===================== 4부 변형과 점검(하루) ===================== */
P.p4_jito=function(h){var W=520,H=380;
  function draw(){var lid=rv(h,'lid')/100,br=rv(h,'brow')/100;var s=svgOf(h,W,H);bg(s,W,H);faceFront(s,{sex:'f',cx:260,top:30,H:320,lid:lid,brow:br,hairCol:'#E9909A',smile:lid>0.3?1:4});
    var lab=lid<0.15?'基本の目':br>0.5?'半分閉じた目 + 上げた眉 → 大胆で自信に満ちた印象':'半分閉じた目 → けだるげ、または気のない印象';out(h).innerHTML='上まぶたを<b>'+f2(lid*100,0)+'%</b> 下げ、眉を <b>'+f2(br*100,0)+'%</b> 上げ → <b>'+lab+'</b>。元のまぶたの位置には薄い線が残ります(目の大きさはそのままという印です)。';}
  allIn(h,draw);draw();};
P.p4_glasses=function(h){var W=520,H=380;
  function draw(){var rim=rv(h,'rim')/100,un=rv(h,'under'),sx=rv(h,'drop')/100;var s=svgOf(h,W,H);bg(s,W,H);var G=faceFront(s,{sex:'f',cx:260,top:30,H:320,hairCol:'#E9909A',glasses:{rim:rim,under:un,drop:sx}});
    var rh=G.eh*rim,top=G.eyelid+G.eh*0.5-rh/2+sx*G.eh,eyeT=G.eyelid,eyeB=G.eyelid+G.eh;var lines=un?[top+rh]:[top,top+rh];var cover=0;lines.forEach(function(y){if(y>eyeT+G.eh*0.15&&y<eyeB-G.eh*0.1)cover+=1;});
    var irisT=G.eyelid-G.eh*0.2,irisB=G.eyelid+G.eh*1.2;var hit=lines.filter(function(y){return y>irisT&&y<irisB;}).length;
    out(h).innerHTML='リム(レンズの縁)の高さ = 目の高さ × <b>'+f2(rim,2)+'</b>'+(un?' · 上フレームのないアンダーリム':' · フレーム全体')+' · 目を横切る、または目に密着したフレーム <b>'+hit+'</b>行。'+(hit?verdict(false,'フレームが目にかかって目が隠れて見えます — リムを大きくするか、アンダーリムにしてください'):verdict(true,'フレームが目を避けて、目元がすべて見えています。'))+' <span class="hint">アニメ風の女性の顔は目が大きく耳の位置が低いため、フレームが目にかかりやすいです。</span>';}
  allIn(h,draw);draw();};
P.p4_pose=function(h){var W=540,H=460;
  function draw(){var tilt=rv(h,'tilt'),turn=rv(h,'turn');var s=svgOf(h,W,H);bg(s,W,H);var cx=270;var g=el('g',{transform:'rotate('+(-tilt*0.5)+' '+cx+' 330)'},s);
    var sw=170-turn*1.6,ty=270;el('path',{d:'M'+P2(cx-sw,ty+tilt*2.2)+' Q'+P2(cx,ty-30)+' '+P2(cx+sw,ty-tilt*2.2)+' L'+P2(cx+sw-10,460)+' L'+P2(cx-sw+10,460)+'Z',fill:'#e9e4f4',stroke:FC.ink,'stroke-width':2.4},g);
    pth(g,'M'+P2(cx+turn*1.2,ty-8)+' L'+P2(cx+turn*2.2,460),{stroke:FC.guide,dash:'6 4',w:2});
    el('ellipse',{cx:cx-sw+12,cy:ty+tilt*2.2+28,rx:26,ry:36,fill:'none',stroke:'rgba(224,51,127,.6)','stroke-width':1.8},g);el('ellipse',{cx:cx+sw-12,cy:ty-tilt*2.2+28,rx:26,ry:36,fill:'none',stroke:'rgba(224,51,127,.6)','stroke-width':1.8},g);
    el('rect',{x:cx-22,y:200,width:44,height:70,fill:FC.skin,stroke:FC.ink,'stroke-width':2},s);faceFront(s,{sex:'m',cx:cx,top:20,H:220,hairCol:'#3a3a44'});
    var stiff=Math.max(0,100-tilt*6-turn*2.5);out(h).innerHTML='肩の傾き <b>'+tilt+'°</b> · 体のひねり <b>'+turn+'</b> → 硬さ指数 <b>'+f2(stiff,0)+'</b> (計算例: 100 − 傾き×6 − ひねり×2.5)。'+(stiff>70?verdict(false,'顔も体も正面で証明写真のように硬く見えます'):stiff<25?verdict(false,'ひねりすぎて顔と体がばらばらに見えます'):verdict(true,'顔は正面、首下は少し斜め — 自然です'));}
  allIn(h,draw);draw();};
P.p4_check=function(h){var W=540,H=440;
  function draw(){var bk=rv(h,'back')/100,cu=rv(h,'chin');var s=svgOf(h,W,H);bg(s,W,H);var G=faceSide(s,{sex:'m',cx:290,cy:180,r:118,back:bk,chinUp:cu});
    el('circle',{cx:G.cx+0.02*G.r,cy:G.cy-0.08*G.r,r:G.r*1.02,fill:'none',stroke:FC.guide,'stroke-width':1.6,'stroke-dasharray':'6 4'},s);
    var bulge=bk>0.25,jut=cu>-3&&cu<6;out(h).innerHTML='後頭部の膨らみ <b>'+f2(bk*100,0)+'%</b> · あごの角度 <b>'+cu+'°</b>('+(cu<0?'引き寄せ':cu>0?'持ち上げ':'正面')+'). '+(bulge?verdict(false,'後頭部が頭のサイズの円(点線)の外に出て、頭が重く鈍く見えます'):verdict(true,'後頭部が円の中にあります'))+' · '+(jut?'首を細くした絵では、この角度だとあごが前に突き出て見えやすいです。あごを引くか(−8°以下)、大きく上げて(10°以上)みてください。':verdict(true,'あごの向きを変えて、突き出した感じを和らげました。'));}
  allIn(h,draw);draw();};
/* ===================== 5부 AI와 얼굴 ===================== */
var FQ={sex:[['','— 性別 —'],['f','woman'],['m','man']],shape:[['','— 輪郭 —'],['round','soft rounded jaw, cheeks fullest at mouth level'],['oval','slim oval face, cheeks fullest above mouth level'],['angular','defined angular jaw, square chin tip']],
 eyes:[['','— 目 —'],['big','large round eyes (height ≈ width), eyes spaced slightly more than one eye width apart'],['almond','narrow almond eyes (height ≈ half the width), eyes spaced one eye width apart']],
 parts:[['','— 部位の高さ —'],['std','upper eyelids at half the head height, nose bottom one quarter above the chin'],['low','facial features placed slightly lower than standard'],['long','features placed high (long midface)']],
 view:[['','— 角度 —'],['front','front view, body turned slightly'],['three','three-quarter view'],['side','side profile facing left, neck tilted forward about five degrees']],
 age:[['','— 年齢・禁止 —'],['adult','an adult in their late twenties with adult proportions; not childlike, no school uniform']]};
function faceForm(host,onchange){var form=document.createElement('div');form.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px 14px;width:100%';host.appendChild(form);
  var lab={sex:'性別のサイン',shape:'輪郭',eyes:'目の形・間隔',parts:'部位の高さ',view:'角度',age:'年齢・禁止'};
  Object.keys(FQ).forEach(function(k){var l=document.createElement('label');l.innerHTML=lab[k]+' <select name="'+k+'">'+FQ[k].map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>';}).join('')+'</select>';form.appendChild(l);});
  form.querySelectorAll('select').forEach(function(x){x.addEventListener('change',onchange);});
  return function(){var o={};Object.keys(FQ).forEach(function(k){o[k]=form.querySelector('[name='+k+']').value;});return o;};}
function facePrompt(o){var t=[],sc=0,miss=[],warn=[];var nm={sex:'性別',shape:'輪郭',eyes:'目',parts:'部位の高さ',view:'角度',age:'年齢・禁止'};
  Object.keys(FQ).forEach(function(k){if(o[k]){sc++;var v=FQ[k].filter(function(x){return x[0]===o[k];})[0][1];t.push(v);}else miss.push(nm[k]);});
  if(o.sex==='m'&&o.eyes==='big')warn.push('男性なのに大きく丸い目 — 幼く、または女性的に見えやすいです');
  if(o.sex==='f'&&o.shape==='angular')warn.push('角張ったあご — 意図したものでなければ女性の顔が硬く見えます');
  if(o.parts==='long')warn.push('中央の顔が長く間延びして見えます');
  if(o.shape==='round'&&o.eyes==='big'&&o.parts==='low'&&o.age!=='adult')warn.push('丸い頬 + 大きな目 + 低い部位 → 年齢が若く見える方向に偏ります。成人の年齢を書いてください');
  var text='Portrait of '+(o.sex==='m'?'a man':o.sex==='f'?'a woman':'a person')+'.\n'+t.slice(o.sex?1:0).map(function(x){return '- '+x;}).join('\n')+'\nNo text, no logos, not resembling any famous character.';
  return {text:text,score:sc,miss:miss,warn:warn};}
P.p5_prompt=function(h){h.innerHTML='';var get=faceForm(h,draw);var pb=document.createElement('div');pb.className='promptbox';pb.innerHTML='<b>組み立てた顔の文章</b><pre aria-live="polite"></pre><button type="button" class="btn">コピー</button>';h.appendChild(pb);
  pb.querySelector('button').addEventListener('click',function(){var t=pb.querySelector('pre').textContent;var b=this;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){b.textContent='コピーしました';},function(){b.textContent='直接選択してコピーしてください';});});
  function draw(){var r=facePrompt(get());pb.querySelector('pre').textContent=r.text;out(h).innerHTML='チェックリスト <b>'+r.score+' / 6</b>'+(r.miss.length?' · 欠けているもの: '+r.miss.join(', '):' · 埋まりました')+(r.warn.length?'<br>'+r.warn.map(function(w){return verdict(false,w);}).join('<br>'):'');}
  draw();};
P.p5_turn=function(h){var W=620,H=300;
  function draw(){var ang=rv(h,'ang'),keep=rv(h,'keep');var s=svgOf(h,W,H);bg(s,W,H);var HH=180,top=50,base=top+HH*0.5;
    faceFront(s,{sex:'f',cx:100,top:top,H:HH,hairCol:'#1E1B22'});
    var t=ang/90,cx2=290,drift=keep?0:t*0.08;var g=el('g',{},s);faceFront(g,{sex:'f',cx:cx2,top:top,H:HH,eyelid:0.5-drift,hairCol:'#1E1B22',gap:1.1*(1-t*0.5)});
    g.setAttribute('transform','translate('+(cx2)+',0) scale('+(1-t*0.35)+',1) translate('+(-cx2)+',0)');
    var r=HH/1.8;faceSide(s,{sex:'f',cx:480,cy:top+r,r:r});
    hline(s,10,600,base,'',FC.guide);ktxt(s,600,base-8,'1/2線',{size:12,anchor:'end',fill:FC.guide,weight:'bold'});
    ktxt(s,100,H-12,'正面',{size:12.5,anchor:'middle'});ktxt(s,290,H-12,ang+'° 回す',{size:12.5,anchor:'middle'});ktxt(s,480,H-12,'横',{size:12.5,anchor:'middle'});
    var e=base-drift*HH;out(h).innerHTML='回した角度 <b>'+ang+'°</b> · 中央の顔の上まぶたの高さ <b>'+f2((e-top)/HH*24,1)+'</b> / 24. '+(keep||ang===0?verdict(true,'正面・斜め・横顔のいずれも上まぶたが1/2線の上にあり、同じ人物に見えます。'):verdict(false,'回すほど目が上に浮き、正面と別人のように見えます — 角度ごとに先に1/2線を引く'));}
  allIn(h,draw);draw();};
P.p5_mask=function(h){var W=300,H=450;var cv=canvasOf(h,W,H,340),ctx=cv.getContext('2d');var K=W/512;
  function draw(){var mw=rv(h,'mw'),mh=rv(h,'mh'),my=rv(h,'my');ctx.fillStyle='#fbfcfd';ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#F8E3D3';ctx.strokeStyle='#2a2230';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(256*K,190*K,95*K,120*K,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#1E1B22';ctx.beginPath();ctx.ellipse(256*K,150*K,110*K,90*K,0,Math.PI,0);ctx.fill();
    ctx.fillRect(146*K,150*K,20*K,180*K);ctx.fillRect(346*K,150*K,20*K,180*K);ctx.fillStyle='#4a3b5c';[[220,200],[292,200]].forEach(function(p){ctx.beginPath();ctx.ellipse(p[0]*K,p[1]*K,14*K,17*K,0,0,7);ctx.fill();});
    ctx.strokeStyle='#2a2230';ctx.beginPath();ctx.moveTo(240*K,262*K);ctx.quadraticCurveTo(256*K,270*K,272*K,262*K);ctx.stroke();ctx.fillStyle='#34363F';ctx.fillRect(150*K,330*K,212*K,440*K);ctx.fillStyle='#F8E3D3';ctx.fillRect(236*K,300*K,40*K,40*K);
    var mx=256-mw/2;ctx.fillStyle='rgba(232,115,26,.28)';ctx.fillRect(mx*K,my*K,mw*K,mh*K);ctx.strokeStyle='#e8731a';ctx.setLineDash([6,4]);ctx.strokeRect(mx*K,my*K,mw*K,mh*K);ctx.setLineDash([]);
    var ratio=mw*mh/393216*100;var hair=my<150,neck=my+mh>320,small=mw<130||mh<60||my>185||my+mh<215;
    out(h).innerHTML='隠れる範囲 '+mw+' × '+mh+' = '+(mw*mh).toLocaleString()+' ÷ 393,216(512×768) = <b>'+f2(ratio,1)+'%</b>'+(hair?' · '+verdict(false,'髪の毛まで隠れて髪型が変わります'):'')+(neck?' · '+verdict(false,'首・襟まで隠れて首の見え方が変わります'):'')+(small?' · '+verdict(false,'目や口が範囲外のため、直した所と直していない所がばらばらです'):'')+(!hair&&!neck&&!small?' · '+verdict(true,'目・鼻・口だけを描き直します'):'');}
  allIn(h,draw);draw();};
var STYF={anime:[1,0.15,'アニメ風','目の縦:横 1:1、鼻は光が当たる点ひとつ、唇の起伏は省略'],semireal:[0.75,0.4,'セミリアル','目 1:1.5、鼻は鼻筋の線と影、唇の起伏は少し'],photo:[0.5,0.8,'実写風','目 1:2、鼻は面と影、唇の起伏はそのまま']};
P.p5_style=function(h){var W=560,H=340,sty='anime';seg2(h,function(v){sty=v;draw();});
  function draw(){var p=STYF[sty];var s=svgOf(h,W,H);bg(s,W,H);faceFront(s,{sex:'f',cx:150,top:30,H:280,eyeRatio:0.92*p[0]+0.0,ew:0.44*140*(0.8+0.2*p[0]),hairCol:'#D8C09A'});faceSide(s,{sex:'f',cx:430,cy:150,r:105,lip:p[1]});
    out(h).innerHTML='<b>'+p[2]+'</b>: '+p[3]+'. 上まぶた1/2、鼻の下1/4のような<b>高さの基準は画風が変わっても同じ</b>で、変わるのは目の形と鼻・唇の表現量です。';}
  draw();};
/* ===================== 6부 진단 ===================== */
var CHECK6=['① 大きな枠(円・駒・横の箱)','② 高さの基準線(1/2・1/4・3つの間隔)','③ 目の箱・間隔','④ 鼻・口・耳の位置','⑤ 首・肩のつなぎ'];
var FAIL6=[2,1,0,0,0,4,2,3];var FAILWHY6=['目の間が目1つ分より狭いです。','部位が上に寄って中央の顔が長くなります。','将棋の駒を長く描きすぎて、あごが尖っています。','後頭部が頭のサイズの円の外へ膨らんでいます。','あごが前に突き出して見える角度です。','頭と首を直線でつなぐと人形のように硬いです。','メガネのフレームが瞳を横切っています。','アニメ風の横顔に唇の起伏を大きく入れました。'];
P.p6_check=function(h){var c=ctl(h),sel=c.querySelector('select');h.innerHTML='';var list=document.createElement('div');list.style.cssText='display:flex;flex-direction:column;gap:6px';h.appendChild(list);var done=0;
  function build(){list.innerHTML='';done=0;CHECK6.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.className='btn';b.style.textAlign='left';b.textContent=t;b.addEventListener('click',function(){press(i,b);});list.appendChild(b);});out(h).innerHTML='チェックリストを<b>上から順に</b>押してみてください。';}
  function press(i,b){var f=+sel.value,at=FAIL6[f];if(done>=99)return;if(i!==done){out(h).innerHTML='順番どおりに！まず <b>'+CHECK6[done]+'</b>をご覧ください。大きな枠から小さな部位へという順番です。';return;}
    if(i<at){b.style.borderColor=C.green;b.style.background='#ecf7ef';b.textContent=CHECK6[i]+' — 通過';done++;out(h).innerHTML=CHECK6[i]+' 通過。次の項目へ。';}
    else{b.style.borderColor=C.red;b.style.background='#fdeceb';b.textContent=CHECK6[i]+' — ここで引っかかる';done=99;out(h).innerHTML='<b>'+CHECK6[i]+'</b>で最初に引っかかりました: '+FAILWHY6[f]+' 下の失敗カード f'+(f+1)+'で直すパーツをご覧ください。';}}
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
    board(S.querySelector('.board'),[['上まぶた',f2(eye*24,1)+' / 24',okE],['鼻の下(あごから)',f2(nose*24,1)+' / 24',okN],['目の間',f2(gap,2)+' 目',okG],['口の位置',f2(mouth*100,0)+'%',okM]]);
    var s=el('svg',{viewBox:'0 0 430 330',role:'img','aria-label':'比率作業台の顔'});var g1=S.querySelector('.g1');g1.innerHTML='';g1.appendChild(s);el('rect',{x:0,y:0,width:430,height:330,fill:'#fbfcfd'},s);
    faceFront(s,{sex:sex,cx:175,top:20,H:290,eyelid:eye,nose:nose,gap:gap,mouth:mouth,guide:['eyelid','nose','mouth'],hairCol:sex==='f'?'#1E1B22':'#3a3a44'});
    var s2=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'基準との差の棒'});var g2=S.querySelector('.g2');g2.innerHTML='';g2.appendChild(s2);
    [['まぶた',Math.abs(eye-0.5)/0.1],['鼻の下',Math.abs(nose-tN)/0.1],['目の間',Math.abs(gap-tG)/0.6],['口',Math.abs(mouth-tM)/0.3]].forEach(function(b,i){var v=clamp(b[1],0,1);el('rect',{x:90,y:20+i*42,width:Math.max(4,240*v),height:24,rx:5,fill:v<0.25?C.green:C.orange},s2);ktxt(s2,84,37+i*42,b[0],{size:12.5,anchor:'end',fill:C.ink});});
    ktxt(s2,90,192,'棒が短いほど基準に近いです',{size:11.5});
    var M=[sex==='f'&&okE&&okN,sex==='m'&&okE&&okN&&okM,okG&&(sex==='f'?gap>=1:true)&&okE];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','博士',(sex==='f'?'女性の基準':'男性の基準')+': 上まぶた12、鼻の下からあごまで '+f2(tN*24,1)+', 口は鼻の下〜あごの '+(sex==='f'?'中央':'鼻側の1/3')+'.'],['haru','e10','助手','現在のまぶた '+f2(eye*24,1)+', 鼻の下 '+f2(nose*24,1)+'です。'+(okE&&okN?'両方の基準線が合いました！':'基準線から合わせましょう。')],['fruitfly','e09','ショウジョウバエ',okG?'目の間も良いです。':'目の間が '+(gap<tG?'狭く寄り集まった目のように':'広がって押し出された目のように')+' 見えます。']]);}
  wire(S,upd);upd();}
var SWAP_T={fs:['女性の正面',{shape:'circle',eye:'1',ear:'low',neck:'thin'}],ms:['男性の正面',{shape:'shogi',eye:'2',ear:'high',neck:'thick'}],fp:['女性の横顔',{shape:'circle',eye:'1',ear:'mid',neck:'thin'}],mp:['男性の横顔',{shape:'shogi',eye:'2',ear:'back',neck:'thick'}]};
function swap(){var S=document.getElementById('swap');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false,hit={};
  function upd(e){if(e)touched=true;var tk=q('target').value,T=SWAP_T[tk][1];var o={shape:q('shape').value,eye:q('eye').value,ear:q('ear').value,neck:q('neck').value};
    var front=tk==='fs'||tk==='ms';var earOk=front?(T.ear===o.ear):(T.ear===o.ear);var ok={shape:o.shape===T.shape,eye:o.eye===T.eye,ear:earOk,neck:o.neck===T.neck};var n=Object.keys(ok).filter(function(k){return ok[k];}).length;
    if(n===4&&touched)hit[tk]=1;
    board(S.querySelector('.board'),[['輪郭',o.shape==='circle'?'円から削る':'円 + 将棋の駒',ok.shape],['目の縦:横',o.eye==='1'?'1:1':'1:2',ok.eye],['耳',{low:'目の中央〜鼻',high:'まぶた〜鼻先',mid:'1/2より少し後ろ',back:'1/2よりかなり後ろ'}[o.ear],ok.ear],['首',o.neck==='thin'?'細く':'太字',ok.neck]]);
    var sex=o.shape==='circle'?'f':'m';var s=el('svg',{viewBox:'0 0 360 330',role:'img','aria-label':'男女入れ替えの結果'});var g1=S.querySelector('.g1');g1.innerHTML='';g1.appendChild(s);el('rect',{x:0,y:0,width:360,height:330,fill:'#fbfcfd'},s);
    if(front){var Gf=faceGeo({sex:sex,cx:180,top:20,H:280});faceFront(s,{sex:sex,cx:180,top:20,H:280,eyeRatio:o.eye==='1'?0.92:0.48,neck:true,neckW:o.neck==='thin'?24:38,earTop:o.ear==='low'?Gf.eyelid+18:Gf.eyelid,earBot:o.ear==='low'?Gf.nose-4:Gf.nose-8});}
    else faceSide(s,{sex:sex,cx:200,cy:140,r:100,earX:{low:0.55,mid:0.55,high:0.66,back:0.68}[o.ear],neckW:o.neck==='thin'?0.25:0.5});
    var s2=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'目標は4つ'});var g2=S.querySelector('.g2');g2.innerHTML='';g2.appendChild(s2);
    Object.keys(SWAP_T).forEach(function(k,i){el('rect',{x:16+i*86,y:40,width:78,height:90,rx:8,fill:hit[k]?'#e8f6ec':'#f2f4f7',stroke:hit[k]?C.green:'#d5dbe2'},s2);ktxt(s2,55+i*86,90,SWAP_T[k][0]+(hit[k]?' ✓':''),{size:11.5,anchor:'middle',fill:C.ink});});
    var M=[!!hit.ms,!!hit.fp,Object.keys(hit).length===4];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','博士','目標: '+SWAP_T[tk][0]+'. 正解した項目 '+n+' / 4.'],['sia','e10','シア',ok.ear?'耳の位置が合っています。':front?'正面では男性の耳がより高い位置にあります(まぶたから鼻先まで)。':'横顔では男性の耳がより後ろにあります。'],['jupanbot','e16','アバボット',n===4?'完成!男女の信号4つがすべて合っています!':'目だけ変えてもダメみたいですね…']]);}
  wire(S,upd);upd();}
function workshop(){var S=document.getElementById('workshop');if(!S)return;var touched=false;var get=faceForm(S.querySelector('.ow'),function(){touched=true;upd();});var job=S.querySelector('[name=job]');job.addEventListener('change',function(){touched=true;upd();});
  function upd(){var o=get();var r=facePrompt(o);S.querySelector('.g1 pre').textContent=r.text;var need={sheet:['parts','eyes'],turn:['view','parts'],goods:['age','shape']}[job.value];var jobOk=need.every(function(k){return o[k];});
    board(S.querySelector('.board'),[['チェックリスト',r.score+' / 6',r.score===6],['依頼状況への適合',jobOk?'合っている':'不足',jobOk],['衝突警告',r.warn.length+'個',r.warn.length===0],['年齢表記',o.age?'成人の明記':'なし',!!o.age]]);
    var s=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'チェックリストのバー'});var g2=S.querySelector('.g2');g2.innerHTML='';g2.appendChild(s);['性別','輪郭','目','部位の高さ','角度','年齢'].forEach(function(t,i){var ok=[o.sex,o.shape,o.eyes,o.parts,o.view,o.age][i];el('rect',{x:76,y:14+i*30,width:ok?260:40,height:20,rx:4,fill:ok?C.teal:'#e3e8ee'},s);ktxt(s,70,29+i*30,t,{size:12.5,anchor:'end',fill:C.ink});});
    var M=[r.score===6&&r.warn.length===0,o.sex==='m'&&o.shape==='angular'&&o.eyes==='almond'&&o.view==='side',o.sex==='f'&&o.shape==='round'&&o.eyes==='big'&&o.age==='adult'];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','博士','依頼状況: '+job.options[job.selectedIndex].text+'. '+(jobOk?'必要なパーツが含まれています。':'この状況に必要なパーツが抜けています。')],['haru','e10','助手','チェックリスト '+r.score+' / 6'+(r.miss.length?', 欠けているもの: '+r.miss.join(', '):'!')],['fruitfly','e09','ショウジョウバエ',r.warn.length?r.warn[0]:'衝突なし。文がお互いに合っています。']]);}
  var cp=S.querySelector('.copy');if(cp)cp.addEventListener('click',function(){var t=S.querySelector('.g1 pre').textContent;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){cp.textContent='コピーしました';},function(){cp.textContent='直接選択してコピーしてください';});});upd();}
var DESK_CA=['目の間が狭い','部位が上に寄る','将棋の駒が長い','後頭部の膨らみ','あごが突き出した角度','首を直線でつなぐ','メガネのフレームが目を隠す','唇の起伏が大きすぎる'];
var DESK_SYM=['両目が中央に寄り、斜視のように見える','額は狭く、目から鼻の間が長いため、顔が間延びして見えます。','男性の顔のあごが尖り、顔が長すぎます','横顔で頭が後ろに大きく膨らみ、鈍く見えます。','首が細い横顔なのにあごが前に突き出て見える','横顔では頭と首が折れた直線でくっついていて、人形のように見えます。','メガネをかけさせたらフレームの線が瞳の真ん中を通る','アニメ風の女性の横顔で口元が前に膨らんでいる'];
function desk(){var S=document.getElementById('desk');if(!S)return;var CA=DESK_CA,SYM=DESK_SYM;
  var cur=0,streak=0,seen={},wrong=0,right=0,touched=false;var r=rng(Date.now()%9999+1);
  function next(){cur=Math.floor(r()*8);S.querySelector('.sym').textContent='症状: '+SYM[cur];var o=S.querySelector('.deskopts');o.innerHTML='';
    var opts=[cur];while(opts.length<4){var k=Math.floor(r()*8);if(opts.indexOf(k)<0)opts.push(k);}opts.sort(function(){return r()-.5;});
    opts.forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=CA[k];b.addEventListener('click',function(){touched=true;if(k===cur){streak++;right++;seen[cur]=1;b.classList.add('ok');setTimeout(next,500);}else{streak=0;wrong++;b.classList.add('no');}upd();});o.appendChild(b);});}
  function upd(){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['連続正解',streak,streak>=3],['正解した種類',n+' / 8',n===8],['正解',right,right>0],['不正解',wrong,wrong===0]]);
    var M=[streak>=3,n===8,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    var s=el('svg',{viewBox:'0 0 360 200',role:'img','aria-label':'正解した失敗の種類'});var g=S.querySelector('.g2');g.innerHTML='';g.appendChild(s);CA.forEach(function(t,i){el('rect',{x:16+(i%4)*86,y:20+Math.floor(i/4)*90,width:78,height:70,rx:8,fill:seen[i]?'#e8f6ec':'#f2f4f7',stroke:seen[i]?C.green:'#d5dbe2'},s);ktxt(s,55+(i%4)*86,60+Math.floor(i/4)*90,'f'+(i+1)+(seen[i]?' ✓':''),{size:14,anchor:'middle',fill:C.ink});});
    say(S.querySelector('.talk'),[['doctor','e10','博士','順序: 大きな枠 → 高さの基準線 → 目の箱 → 鼻・口・耳 → 首・肩。'],['haru','e10','助手','連続 '+streak+'個、正解した種類 '+n+' / 8です。'],['x2','e09','評価団 X2',wrong?'間違えた内容は第6部の失敗カードで再確認してください。':'まだ間違いはありません！']]);}
  next();upd();}
/* 프롬프트 복사 버튼(직접 만들기 실습) */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.promptbox .copy');if(!b||b.closest('#workshop'))return;var pre=b.parentNode.querySelector('pre');if(!pre)return;var t=pre.textContent;
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){b.textContent='コピーしました';},function(){b.textContent='直接選択してコピーしてください';});else b.textContent='直接選択してコピーしてください';});
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);var LG=(document.documentElement.lang||'ko').slice(0,2);function tx(o){o=o||{};return o[LG]||o.en||o.ko||'';}
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='概念を探す（例: 影、しわ、強さ）';inp.setAttribute('aria-label','知識インデックス検索');
  var TY={Concept:'概念',Method:'方法',Analogy:'比喩',Application:'用途',OpenQuestion:'開かれた質問'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(n.label.ko+' '+n.label.en+' '+tx(n.label)+' '+tx(n.definition)).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?tx(m.label):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+tx(n.label)+'</b><span class="muted">'+(tx(n.label)===n.label.en?'':n.label.en)+'</span><div>'+tx(n.definition)+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">隣: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+n.anchor+'">解説を見る →</a></div>';}).join('');}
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

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='実験を読み込めませんでした。';if(window.console)console.warn(k,e);}}});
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
