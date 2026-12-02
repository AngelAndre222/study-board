/* study-board v1.0.0 · engine for color-coded study boards · github.com — see README */
function r1(v){return Math.round(v*10)/10}
function fr(t,b){return'<span class="f"><span>'+t+'</span><span>'+b+'</span></span>'}
function mol(A,B,L,C,w,h,d,x,dw){var s='<svg viewBox="0 0 '+w+' '+h+'" width="'+(dw||w)+'" style="max-width:100%;height:auto" role="img"><title>'+d+'</title><g stroke="currentColor" stroke-width="1.5" stroke-linecap="round">';
B.forEach(function(b){var p=A[b[0]],q=A[b[1]],dx=q[1]-p[1],dy=q[2]-p[2],n=Math.sqrt(dx*dx+dy*dy),ux=dx/n,uy=dy/n,kp=p[0].length>1?12:8,kq=q[0].length>1?12:8,o=b[2]||1;for(var i=0;i<o;i++){var f=(i-(o-1)/2)*4;s+='<line x1="'+r1(p[1]+ux*kp-uy*f)+'" y1="'+r1(p[2]+uy*kp+ux*f)+'" x2="'+r1(q[1]-ux*kq-uy*f)+'" y2="'+r1(q[2]-uy*kq+ux*f)+'"/>'}});
s+='</g><g fill="currentColor" font-size="15" text-anchor="middle">';
A.forEach(function(a){s+='<text x="'+a[1]+'" y="'+(a[2]+5)+'">'+a[0]+'</text>'});
(L||[]).forEach(function(l){var a=A[l[0]],t=l[1]*Math.PI/180,r=l[2]||12,cx=a[1]+r*Math.cos(t),cy=a[2]-r*Math.sin(t),px=Math.sin(t)*2.6,py=Math.cos(t)*2.6;s+='<circle cx="'+r1(cx-px)+'" cy="'+r1(cy-py)+'" r="1.6"/><circle cx="'+r1(cx+px)+'" cy="'+r1(cy+py)+'" r="1.6"/>'});
(C||[]).forEach(function(c){var a=A[c[0]],t=c[2]*Math.PI/180;s+='<text x="'+r1(a[1]+17*Math.cos(t))+'" y="'+r1(a[2]-17*Math.sin(t)+4)+'" font-size="13">'+c[1]+'</text>'});
return s+'</g>'+(x||'')+'</svg>'}
function rad(c,Ls,cl,cf,d,lab,dw){var A=[[c,100,80]],B=[],L=[],C=[];(cl||[]).forEach(function(t){L.push([0,t,15])});if(cf)C.push([0,cf[0],cf[1]]);
Ls.forEach(function(l,i){var t=l[0]*Math.PI/180;A.push([lab||'F',r1(100+54*Math.cos(t)),r1(80-54*Math.sin(t))]);B.push([0,i+1,l[1]]);(l[2]==3?[0,90,-90]:l[2]==2?[60,-60]:[]).forEach(function(o){L.push([i+1,l[0]+o,12])});if(l[3])C.push([i+1,l[3],l[2]==2?l[0]:l[0]+45])});
return mol(A,B,L,C,200,160,d,'',dw)}
(function(){
var CSS='.board{--c1:#185FA5;--c2:#0F6E56;--c3:#534AB7;--c4:#993C1D;--c5:#993556;--c6:#854F0B;--c7:#3B6D11;background:var(--surface-2);border:0.5px solid var(--border);border-radius:12px;padding:20px 16px;font-size:16px;line-height:1.6;color:var(--text-primary)}\n[data-mode="dark"] .board{--c1:#85B7EB;--c2:#5DCAA5;--c3:#AFA9EC;--c4:#F0997B;--c5:#ED93B1;--c6:#FAC775;--c7:#97C459}\n@media (prefers-color-scheme:dark){:root:not([data-mode]) .board{--c1:#85B7EB;--c2:#5DCAA5;--c3:#AFA9EC;--c4:#F0997B;--c5:#ED93B1;--c6:#FAC775;--c7:#97C459}}\n.s1{color:var(--c1)}.s2{color:var(--c2)}.s3{color:var(--c3)}.s4{color:var(--c4)}.s5{color:var(--c5)}.s6{color:var(--c6)}.s7{color:var(--c7)}\n.board p{margin:0}\n.board b{font-weight:500}\n.lab{font-size:13px;color:var(--text-secondary)}\n.big{font-size:22px;line-height:1.5}\n.q,.turn{background:var(--bg-neutral);border-radius:var(--radius);padding:14px 16px;margin-top:12px}\n.board>.q:first-child{margin-top:0}\n.step{padding:16px 0}\n.step+.step,.hint,.hint+.step{border-top:0.5px solid var(--border)}\n.hint{margin-top:14px}\n.hd{display:flex;align-items:center;gap:10px}\n.num{flex:none;width:28px;height:28px;border-radius:50%;border:1.5px solid currentColor;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:500}\n.why{font-size:15px;color:var(--text-secondary);padding:4px 0 10px}\n.work{font-family:var(--font-mono);font-size:16px;display:flex;flex-wrap:wrap;align-items:center;gap:8px}\n.jn{font-family:var(--font-mono);font-size:16px;padding-top:8px}\n.f{display:inline-flex;flex-direction:column;align-items:center}\n.f>:first-child{border-bottom:1.5px solid currentColor;padding:0 4px}\n.row{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start;padding-top:8px}\n.q+.row{padding-top:12px}\n.pc{display:inline-flex;flex-direction:column;align-items:center;font-size:15px}\n.pc>:first-child{font-size:22px;line-height:1.5;border-bottom:2px solid currentColor;padding:0 4px}\n.pc .m{font-size:13px;color:var(--text-secondary)}\n.blank>:first-child{border:1.5px dashed currentColor;border-radius:var(--radius);min-width:44px;text-align:center}\n.opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding-top:10px}\n.tiles{display:flex;flex-wrap:wrap;gap:8px;padding-top:10px}\n.opts button,.tiles button{min-height:54px;min-width:68px;line-height:1.3;font-size:17px;padding:6px 10px}\n.opts small,.tiles small{display:block;font-size:13px;color:var(--text-secondary)}\n.board button:disabled{color:var(--text-muted);opacity:.45;border-style:dashed;cursor:default}\n.board button:disabled,.board button:disabled *{text-decoration:line-through}\n.board button:disabled::after{content:\'✗ tried\';display:block;font-size:12px;text-decoration:none}\n.bar{height:4px;background:var(--bg-neutral);border-radius:2px;margin:6px 0}\n.bar span{display:block;height:4px;width:0;border-radius:2px;background:var(--c2)}\n.key{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:13px;color:var(--text-secondary);padding-top:14px}\n.sw{display:inline-block;width:10px;height:10px;border-radius:2px;background:currentColor;margin-right:6px}\n.ctrl{display:flex;flex-wrap:wrap;gap:8px;padding-top:12px}\n.ch{width:100%;border-collapse:collapse;font-size:15px}\n.ch td,.ch th{padding:6px 4px;border-top:0.5px solid var(--border);text-align:left;vertical-align:top}\n.ch th{font-size:13px;color:var(--text-secondary);font-weight:400;border-top:0}\n.mono{font-family:var(--font-mono);font-size:15px;white-space:pre-wrap}\n.err{color:var(--text-danger);font-size:13px}\n.board button.on{border-color:var(--border-accent);background:var(--bg-accent);color:var(--text-accent)}\n.nav{display:flex;flex-wrap:wrap;gap:6px;padding:6px 0 8px}\n.nav button{min-height:40px;padding:2px 10px;font-size:14px}\n.nav button.cur{border:2px solid var(--text-primary);font-weight:500}\n.pin{display:flex;flex-wrap:wrap;gap:8px;align-items:center;border-top:0.5px solid var(--border);margin-top:14px;padding-top:12px;position:sticky;bottom:0;background:var(--surface-2)}\n.figs{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding-top:6px}';
function addCss(){if(document.getElementById('sb-css'))return;var s=document.createElement('style');s.id='sb-css';s.textContent=CSS;(document.head||document.documentElement).appendChild(s)}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
addCss();
window.SB=function(D,el){addCss();var box=typeof el=='string'?document.getElementById(el):el||document.getElementById('sb');
if(!box){box=document.createElement('div');document.body.appendChild(box)}
box.innerHTML='<div class="board"><p class="lab">'+esc(D.title||'Study board')+'</p><div class="nav" id="nav" aria-label="Parts"></div><p class="lab" id="stg">Loading</p><div class="bar"><span id="fill"></span></div><div id="main"><div class="q">Loading your board…</div></div><div class="pin"><button id="bk">← Back</button><button id="nx">Next part →</button><span class="lab" id="note" role="status"></span></div><div class="key"><span><span class="sw s1"></span>step 1</span><span><span class="sw s2"></span>step 2</span><span><span class="sw s3"></span>step 3</span><span>✓ done clean · ↻ done with a miss · bold = where you are</span></div></div>';
run(D)};
window.SB.version='v1.0.0';
function run(D){
var $=function(i){return document.getElementById(i)},M=$('main'),NV=$('nav'),P=D.parts,N=P.length,S={},U={tried:{},seq:[]},cur=0,KEY=D.key||'study-board',ref=null,busy=0,dirty=0,touched=0,erase=0,tmr=0,
W='sharp|sharpest,focused|most focused,determined|most determined,disciplined|most disciplined,patient|most patient,brave|bravest,calm|calmest,consistent|most consistent,curious|most curious,resilient|most resilient,confident|most confident,driven|most driven,precise|most precise,fearless|most fearless,steady|steadiest,bold|boldest,relentless|most relentless,dedicated|most dedicated,unstoppable|most unstoppable,prepared|most prepared,hardworking|hardest working,inspiring|most inspiring,kind|kindest,strong|strongest,grounded|most grounded'.split(','),
FR=['I am the {s} me I can be!','I am {a}, and I show it every rep!','I am getting more {a} every single day!','I am {a} in class, in the gym, and in life!'],
BK=['I am calm, prepared, and ready for this exam!','I am earning my confidence one right answer at a time!','I am locked in, and distractions bounce right off me!','I am trusting my process, and it is working!','I am turning effort into skill right now!','I am the kind of student who finishes strong!','I am growing my focus like a muscle!','I am making hard things look fun!','I am showing up for my future self!','I am stronger than any excuse today!','I am remembering more with every answer I produce!'],
GR=['I am learning, and every mistake shows me exactly where to grow.','I am loving the process.','I am getting stronger every time I fix a step.','I am patient with myself, and I keep going.'],
AI=Math.floor(Math.random()*500),GI=0;
if(D.me)FR.push('I am '+D.me+', and I am {a}!');if(D.goal)BK.push('I am getting closer to '+D.goal+' with every part!');
function aff(m){if(m)return GR[GI++%GR.length];AI+=37;var n=AI,w=W[n%W.length].split('|');return(n%3?FR[n%FR.length].replace('{a}',w[0]).replace('{s}',w[1]):BK[Math.floor(n/3)%BK.length])+' '+['🔥','💪','🙌'][n%3]}
function idx(id){for(var i=0;i<N;i++)if(P[i].id==id)return i;return 0}
function fresh(all){P.forEach(function(x){S[x.id]={f:0,done:0,miss:0}});if(!all)(D.done||[]).forEach(function(id){S[id]={f:P[idx(id)].fs.length,done:1,miss:0}});cur=all?0:idx(D.start);U={tried:{},seq:[]}}
function load(o){if(!o||typeof o!='object'||!o.s)return;P.forEach(function(x){var v=o.s[x.id];if(v)S[x.id]={f:Math.max(0,Math.min(+v.f||0,x.fs.length)),done:v.done?1:0,miss:+v.miss||0}});if(typeof o.c=='number'&&o.c>=0&&o.c<=N)cur=o.c}
function snap(){return{c:cur,s:JSON.parse(JSON.stringify(S))}}
function save(){touched=1;try{localStorage.setItem(KEY,JSON.stringify(snap()))}catch(e){}if(ref){clearTimeout(tmr);tmr=setTimeout(push,800)}}
function push(){if(!ref)return;if(busy){dirty=1;return}busy=1;dirty=0;ref.set(snap()).then(fin,fin)}
function fin(){busy=0;if(dirty)push()}
function note(t){$('note').textContent=t||''}
function cs(i){return's'+(i%7+1)}
function cf(){return P[cur].fs[S[P[cur].id].f]}
function vs(F){return F.sh||String(F.a).replace('-','−')}
function ans(F){if(F.t=='q')return F.a.join(F.j||'');if(F.t=='p')return F.a;return(F.v||'')+(F.x?'<sup>'+vs(F)+'</sup>':' '+vs(F))+(F.u||'')}
function done1(F,i){return'<div class="step"><p class="hd"><span class="num '+cs(i)+'">'+(i+1)+'</span><b>'+F.l+'</b></p>'+(F.t=='w'?'<div style="padding-top:4px">'+F.m+'</div>':'<p class="big '+cs(i)+'" style="padding-top:4px">'+ans(F)+'</p>')+'<p class="why">Why: '+F.y+'</p></div>'}
function act(F,i){var c=cs(i),h='<div class="step"><p class="hd"><span class="num '+c+'">'+(i+1)+'</span><b>'+F.l+'</b></p>';
if(F.r)h+='<p style="padding:4px 0 6px">'+F.r+'</p>';
if(F.t=='n'){var a=U.buf||'?',e=U.ex||'?';if(F.sci){if(U.slot)e='<u>'+e+'</u>';else a='<u>'+a+'</u>'}
h+='<div class="q big"><span class="'+c+'">'+(F.v||'')+(F.x?'<sup>'+a+'</sup>':' '+(F.sci?a+' × 10<sup>'+e+'</sup>':a))+(F.u||'')+'</span></div><div class="tiles">'+['1','2','3','4','5','6','7','8','9','0','.','−'].map(function(d){return'<button data-k="'+d+'" aria-label="'+(d=='−'?'minus sign':d=='.'?'decimal point':d)+'">'+d+'</button>'}).join('')+(F.sci?'<button data-a="slot"'+(U.slot?' class="on"':'')+'>'+(U.slot?'Back to the number':'× 10ⁿ: enter the power')+'</button>':'')+'</div><div class="ctrl"><button data-a="del">Undo a tap</button><button data-a="clr">Clear</button><button data-a="chk">Check</button></div>'}
else if(F.t=='p')h+='<div class="tiles">'+F.o.map(function(o,j){return'<button data-o="'+j+'"'+(U.tried[o]?' disabled':'')+'>'+o+'</button>'}).join('')+'</div>';
else if(F.t=='q')h+='<div class="q big"><span class="'+c+'">'+(U.seq.length?U.seq.map(function(j){return F.o[j]}).join(F.j||''):'?')+'</span></div><div class="tiles">'+F.o.map(function(o,j){return'<button data-o="'+j+'"'+(U.seq.indexOf(j)>=0?' class="on"':'')+'>'+o+'</button>'}).join('')+'</div><div class="ctrl"><button data-a="del">Undo a tap</button><button data-a="clr">Clear</button><button data-a="chk">Check</button></div>';
else h+=U.shown?'<div class="q"><p class="lab">'+(P[cur].nk?'Standard answer':(D.kl||'The key'))+'</p>'+F.m+'</div><div class="ctrl">'+(U.fix?'<button data-a="ok">I fixed it on paper</button>':'<button data-a="ok">I had every piece</button><button data-a="no">I missed a piece</button>')+'</div>':'<div class="ctrl"><button data-a="show">I wrote it. Compare with the key</button>'+(U.hint?'':'<button data-a="hint">Hint first</button>')+'</div>';
if(U.msg)h+='<p style="padding-top:10px">'+U.msg+'</p>';
if(U.m||U.hint)h+='<div class="hint"><div class="q"><p class="lab">Hint · your problem</p><p>'+F.h+'</p>'+(U.m>2&&F.t!='w'?(U.rev?'<p style="padding-top:8px"><b>Answer:</b> '+ans(F)+'. Enter it yourself to lock it in.</p>':'<div class="ctrl"><button data-a="rev">Show the answer</button></div>'):'')+'</div></div>';
return h+'</div>'}
function nav(){var h='';P.forEach(function(x,i){var s=S[x.id];h+='<button data-g="'+i+'"'+(i==cur?' class="cur" aria-current="step"':'')+'>'+(x.c||x.id)+(s.done?(s.miss?' ↻':' ✓'):'')+'</button>'});NV.innerHTML=h+'<button data-g="'+N+'"'+(cur>=N?' class="cur" aria-current="step"':'')+'>Summary</button>'+(D.next?'<span class="lab" style="align-self:center">more on the board below ↓</span>':'')}
function cnt(){var d=0,c=0;P.forEach(function(x){var s=S[x.id];if(s.done){d++;if(!s.miss)c++}});return[d,c]}
function deep(x){var d=x.d;if(!d)return'';var h='<div class="hint"><div class="q"><p class="lab">Go deeper · '+(x.c||x.id)+'</p><p><b>Method:</b> '+d[0]+'</p></div>';d[1].forEach(function(t,i){h+='<div class="step"><p class="hd"><span class="num '+cs(i)+'">'+(i+1)+'</span><b>'+t[0]+'</b></p><p class="why">'+t[1]+'</p></div>'});if(d[2])h+='<div class="step"><p class="lab">Memorize</p>'+d[2]+'</div>';return h+'<div class="q"><p class="lab">Twin example</p><p>'+d[3]+'</p></div></div>'}
function render(){nav();var k=cnt();$('fill').style.width=Math.round(100*k[0]/N)+'%';if(cur>=N)return end(k);
var x=P[cur],s=S[x.id],h='<div class="q">'+x.q+'</div>';
$('stg').textContent='Part '+(x.c||x.id)+' · step '+Math.min(s.f+1,x.fs.length)+' of '+x.fs.length+' · '+k[0]+' of '+N+' parts done';
if(x.k)h+='<div class="q"><p class="lab">From your equation sheet</p><p>'+x.k+'</p></div>';
x.fs.forEach(function(F,i){if(i<s.f)h+=done1(F,i)});
if(s.f<x.fs.length)h+=act(x.fs[s.f],s.f);
else{if(!U.aff)U.aff=aff(s.miss);h+='<div class="step"><p class="hd"><b>Put it together</b></p><p><b>'+(s.miss?'You got there.':'Correct.')+'</b> '+x.a+(x.nk?'':' This matches the key.')+'</p><p style="padding-top:8px"><b>'+U.aff+'</b></p><div class="ctrl"><button data-a="next">Next part →</button></div></div>'}
h+='<div class="ctrl"><button data-a="deep">'+(U.deep?'Hide the deeper lesson':'Go deeper')+'</button></div>'+(U.deep?deep(x):'');
M.innerHTML=h}
function end(k){$('stg').textContent='Summary · '+k[0]+' of '+N+' parts done';var rv=P.filter(function(x){var s=S[x.id];return!s.done||s.miss});
M.innerHTML='<div class="q"><p class="lab">Summary</p><p><b>You finished '+k[0]+' of '+N+' parts, '+k[1]+' of them clean.</b></p>'+(rv.length?'<p style="padding-top:6px">To finish or review: '+rv.map(function(x){return(x.c||x.id)+(S[x.id].done?' ↻':'')}).join(', ')+'</p>':'')+'</div><p style="padding-top:12px"><b>'+aff(0)+'</b></p>'+(D.next?'<div class="q"><p><b>Keep going:</b> '+D.next+'</p></div>':'')+'<div class="ctrl">'+(rv.length?'<button data-a="rv">Go to '+(rv[0].c||rv[0].id)+'</button>':'')+''+(D.next?'':'<button data-a="photo">Check my paper work ↗</button>')+'<button data-a="wipe">'+(erase?'Tap again to erase all progress':'Start over')+'</button></div>'}
function go(i){cur=Math.max(0,Math.min(N,i));U={tried:{},seq:[]};erase=0;note('');save();render()}
function back(){note('');if(cur<N){var s=S[P[cur].id];if(s.f>0){s.f--;s.done=0;U={tried:{},seq:[],deep:U.deep};save();return render()}}if(cur==0)return note('This is the first step.');go(cur-1)}
function err(t){U.msg='<span class="err">'+t+'</span>';return null}
function nm(v){return parseFloat(String(v).replace('−','-'))}
function chkN(F){if(!U.buf||U.buf=='−')return err('Tap a number first.');if(F.sci&&(!U.ex||U.ex=='−'))return err('Add the power of 10: tap × 10ⁿ, then the power.');var v=F.sci?nm(U.buf)*Math.pow(10,nm(U.ex)):nm(U.buf);if(isNaN(v))return err('That is not a number yet.');var ok=F.tol?Math.abs(v-F.a)<=Math.abs(F.a)*F.tol:Math.abs(v-F.a)<1e-9;if(ok&&F.sci){var m=Math.abs(nm(U.buf));if(m<1||m>=10)U.n2='Right value. On the exam, keep one digit before the decimal point.'}return ok}
function check(){var x=P[cur],s=S[x.id],F=x.fs[s.f],ok;if(F.t=='n')ok=chkN(F);else if(F.t=='q')ok=U.seq.length?U.seq.map(function(j){return F.o[j]}).join('|')==F.a.join('|'):err('Tap the tiles in order first.');if(ok===null)return render();if(ok)adv(x,s);else miss(s,F)}
function adv(x,s){var d=U.deep,n2=U.n2;s.f++;U={tried:{},seq:[],deep:d};if(s.f>=x.fs.length){s.done=1;U.aff=aff(s.miss)}else U.msg='<b>Yes.</b>'+(n2?' '+n2:'');save();render()}
function miss(s,F){U.m=(U.m||0)+1;s.miss++;U.msg=U.m<2?'<b>Not yet.</b> Read the hint, then try again.':'<b>Still off.</b> Read the hint again, or tap Go deeper for a twin example.';U.buf='';U.ex='';U.slot=0;U.seq=[];save();render()}
function pick(j){var x=P[cur],s=S[x.id],F=x.fs[s.f],o=F.o[j];if(F.t=='q'){if(U.seq.indexOf(j)<0)U.seq.push(j);U.msg='';return render()}if(o==F.a)adv(x,s);else{U.tried[o]=1;miss(s,F)}}
function key(k){var t=U.slot?'ex':'buf',v=U[t]||'';if(k=='−')v=v.charAt(0)=='−'?v.slice(1):'−'+v;else if(k=='.'){if(!U.slot&&v.indexOf('.')<0)v+=(v==''||v=='−')?'0.':'.'}else if(v.replace(/[−.]/g,'').length<6)v+=k;U[t]=v;U.msg=''}
function ask(t){if(typeof sendPrompt=='function'){sendPrompt(t);return}try{navigator.clipboard.writeText(t).then(function(){note('Copied. Paste it into your Claude chat with the photo.')},function(){note('Open your Claude chat and send the photo with a request to check it.')})}catch(e){note('Open your Claude chat and send the photo with a request to check it.')}}
function T(f){try{f()}catch(e){M.innerHTML='<div class="q">Something went wrong on this board.</div><div class="ctrl"><button data-a="retry">Try again</button></div>'}}
$('bk').addEventListener('click',function(){T(back)});
$('nx').addEventListener('click',function(){T(function(){if(cur>=N)note(D.next?'Keep going on the board below ↓':'This is the end. Pick a part above to review it.');else go(cur+1)})});
NV.addEventListener('click',function(e){var b=e.target.closest('button');if(b)T(function(){go(+b.getAttribute('data-g'))})});
M.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;var a=b.getAttribute('data-a');T(function(){
if(b.hasAttribute('data-k')){key(b.getAttribute('data-k'));render()}
else if(b.hasAttribute('data-o'))pick(+b.getAttribute('data-o'));
else if(a=='chk')check();
else if(a=='del'){if(cf().t=='q')U.seq.pop();else if(U.slot)U.ex=(U.ex||'').slice(0,-1);else U.buf=(U.buf||'').slice(0,-1);render()}
else if(a=='clr'){U.buf='';U.ex='';U.slot=0;U.seq=[];render()}
else if(a=='slot'){U.slot=U.slot?0:1;render()}
else if(a=='show'){U.shown=1;render()}
else if(a=='hint'){U.hint=1;render()}
else if(a=='ok')adv(P[cur],S[P[cur].id]);
else if(a=='no'){S[P[cur].id].miss++;U.fix=1;U.msg='Fix it on paper from the key now, then tap I fixed it on paper.';save();render()}
else if(a=='rev'){U.rev=1;render()}
else if(a=='deep'){U.deep=!U.deep;render()}
else if(a=='next')go(cur+1);
else if(a=='rv'){var r=P.filter(function(x){var s=S[x.id];return!s.done||s.miss});if(r.length)go(idx(r[0].id))}
else if(a=='photo')ask(D.photo||'I finished my study board. I am attaching one photo of all my paper work. Check it.');
else if(a=='wipe'){if(!erase){erase=1;render()}else{erase=0;fresh(1);save();render()}}
else if(a=='retry')render()})});
fresh();try{load(JSON.parse(localStorage.getItem(KEY)||'null'))}catch(e){}
T(render);
if(window.claude&&typeof window.claude.use=='function'){Promise.all([window.claude.use('db'),window.claude.use('user')]).then(function(r){var db=r[0],us=r[1];if(!db||!us)return null;return us.id().then(function(id){if(!id)return;var rf=db.doc('data/users/'+id+'/'+KEY),to=setTimeout(function(){note('Saved progress is still loading.')},10000);return rf.get().then(function(sn){clearTimeout(to);note('');if(sn.exists&&!touched){load(sn.data());U={tried:{},seq:[]};T(render)}ref=rf;if(touched)push()},function(){clearTimeout(to);note('')})})}).catch(function(){})}
}
})();
