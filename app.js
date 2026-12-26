{
/* ---------- Utilidades ---------- */
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const flat=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const svg=(b,v='0 0 24 24',c='')=>`<svg viewBox="${v}" class="${c}" aria-hidden="true">${b}</svg>`;
const by=Object.fromEntries(Q.map(q=>[q.id,q]));

/* ---------- Progreso guardado en este teléfono ---------- */
const KEY='rumbo-licencia-1',NUEVO=()=>({b:{},ls:{},xp:0,streak:0,last:'',name:'',date:'',snd:true,voz:true,leer:true,pausa:3,vel:.92,quien:'',en:true,rec:0,ex:[],cur:null});
// Solo se acepta lo que tenga la forma esperada: un dato dañado nunca debe impedir que la app abra.
let S=NUEVO();const tipo=v=>Array.isArray(v)?'lista':v===null?'nada':typeof v;
try{const g=JSON.parse(localStorage.getItem(KEY)||'{}');for(const k in S)if(k!='cur'&&tipo(g[k])==tipo(S[k]))S[k]=g[k];const c=g.cur;if(Array.isArray(c?.p)&&c.p[c.i]&&c.p.every(x=>by[x[0]]))S.cur=c}catch(e){}
for(const k in S.b)if(!Array.isArray(S.b[k]))delete S.b[k];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const GAP=[0,1,2,4,8,16],box=id=>S.b[id]?.[0]||0;
const mark=(id,ok)=>{const b=ok?Math.min(5,box(id)+1):1;S.b[id]=[b,day(ok?GAP[b]:0),ok?1:0];save()};
const due=()=>Q.filter(q=>S.b[q.id]&&S.b[q.id][1]<=day());
const weak=()=>Q.filter(q=>S.b[q.id]&&!S.b[q.id][2]);
const pct=()=>Math.round(100*Q.reduce((s,q)=>s+Math.min(3,box(q.id)),0)/(3*Q.length));
const live=()=>S.last>=day(-1)?S.streak:0;
const win=xp=>{S.xp+=xp;if(S.last!=day()){S.streak=S.last==day(-1)?S.streak+1:1;S.last=day()}save()};
const U=UNIDADES.map((u,i)=>{const qs=Q.filter(q=>q.u==i),k=Math.ceil(qs.length/5);return{...u,L:Array.from({length:k},(_,j)=>{const p=qs.slice(Math.round(j*qs.length/k),Math.round((j+1)*qs.length/k));return{id:p[0].id,qs:p}})}});
const LEC=U.flatMap(u=>u.L);

/* ---------- Dibujos ---------- */
const I={fire:svg('<path d="M13 1c1 6 7 8 7 14a8 8 0 0 1-16 0c0-4 3-5 3-9 3 1 4 3 4 5 2-2 3-6 2-10z" fill="#e4502f"/><path d="M12 13c1 2 4 3 4 6a4 4 0 0 1-8 0c0-3 3-3 4-6z" fill="#ffc629"/>'),
 star:svg('<path d="m12 1 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#e59e1b"/>'),
 id:svg('<rect x="1" y="4" width="22" height="16" rx="3" fill="#1a4f92"/><circle cx="7.500" cy="10.500" r="2.500" fill="#fff"/><path d="M3.500 17c0-5 8-5 8 0zM14 9h6v2h-6zM14 13h6v2h-6z" fill="#fff"/>'),
 stop:svg('<path d="M5 5h14v14H5z" fill="currentColor"/>'),
 snd:svg('<path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/><path d="M16 8c3 2 3 6 0 8M18 5c5 4 5 10 0 14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'),
 camino:svg('<path d="M7 2h10l4 20H3z" fill="currentColor"/><path d="M12 4v3M12 10v3M12 16v4" stroke="#ffc629" stroke-width="2.400"/>'),
 repaso:svg('<path d="M4 12a8 8 0 0 1 14-5M20 12a8 8 0 0 1-14 5" stroke="currentColor" stroke-width="3" fill="none"/><path d="M20 2v7h-7zM4 22v-7h7z" fill="currentColor"/>'),
 examen:svg('<path d="M4 2h16v20H4z" fill="currentColor"/><path d="m7 8 2 2 3-4M7 16l2 2 3-4M14 9h4M14 17h4" stroke="#ffc629" stroke-width="2" fill="none"/>'),
 senales:svg('<path d="M12 1 23 12 12 23 1 12z" fill="currentColor"/><path d="M12 6v8M12 16v2.500" stroke="#ffc629" stroke-width="2.800"/>'),
 mas:svg('<path d="M3 5h18v3H3zM3 11h18v3H3zM3 17h18v3H3z" fill="currentColor"/>')};
/* Rubí, la cardenal: el cardenal es el ave del estado de Indiana */
const rubi=(m='hi',c='')=>`<svg class="${c}" viewBox="0 0 120 120" aria-hidden="true"><path d="M48 106l-4 9M50 107l3 8M72 106l4 9M70 107l-3 8" stroke="#e08a12" stroke-width="4" stroke-linecap="round"/><path d="M60 2c-2 12-22 18-27 42-3 8-11 20-11 36 0 20 16 30 38 30s38-10 38-30c0-16-8-28-11-36C83 24 66 18 60 2z" fill="#d3202a"/><path d="M60 2c6 16 23 22 27 42 3 8 11 20 11 36 0 20-16 30-38 30 24-14 28-70 0-108z" fill="#ad141f"/><path d="M60 2c-2 12-12 16-19 27 10-6 14-8 19-9 6 1 11 4 19 9C73 18 64 14 60 2z" fill="#e8404a"/><path d="${m=='yay'?'M24 72C6 62 4 46 7 36c13 5 21 16 24 28zM96 72c18-10 20-26 17-36-13 5-21 16-24 28z':'M25 66c-13 8-13 24-7 34 10-4 17-12 18-26zM95 66c13 8 13 24 7 34-10-4-17-12-18-26z'}" fill="#8f0f19"/><path d="M60 38c-7-6-25-4-26 8-1 14 14 22 26 22s27-8 26-22c-1-12-19-14-26-8z" fill="#1e1a1d"/><circle cx="46" cy="44" r="${m=='no'?7.500:9.500}" fill="#fff"/><circle cx="74" cy="44" r="${m=='no'?7.500:9.500}" fill="#fff"/><circle cx="47.500" cy="45" r="5.500" fill="#14263b"/><circle cx="72.500" cy="45" r="5.500" fill="#14263b"/><circle cx="49.500" cy="43" r="1.900" fill="#fff"/><circle cx="74.500" cy="43" r="1.900" fill="#fff"/>${m=='no'?'<path d="m35 33 13 4M85 33l-13 4" stroke="#8f0f19" stroke-width="4" stroke-linecap="round"/>':''}<path d="M47 53c6-6 20-6 26 0-2 8-9 14-13 15-4-1-11-7-13-15z" fill="#ff9a1f"/><path d="${m=='yay'?'M49 56h22c-2 9-8 13-11 13s-9-4-11-13z':'M48 55c7 4 17 4 24 0'}" fill="${m=='yay'?'#7d1418':'none'}" stroke="#b45f06" stroke-width="2"/><path d="M44 84c9 9 23 9 32 0M48 95c7 5 17 5 24 0" stroke="#f26a72" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
const pinta=q=>!q.g?'':SEN[q.g]?`<svg class="sen" viewBox="0 0 100 100" role="img" aria-label="Dibujo de la señal">${SEN[q.g]}</svg>`:`<svg class="esc" viewBox="0 0 300 170" role="img" aria-label="Dibujo de la situación">${ESCENA[q.g]}</svg>`;
const mini=q=>!q.g?'':SEN[q.g]?svg(SEN[q.g],'0 0 100 100'):svg(ESCENA[q.g],'65 0 170 170');

/* ---------- Voz y sonidos ---------- */
const TTS=window.speechSynthesis;let voices=[];const lv=()=>{try{voices=[...TTS?.getVoices()||[]]}catch(e){}pintaVoces()};
const espera=ms=>new Promise(r=>setTimeout(r,ms)),reg=v=>v.lang.replace('_','-');
/* Palabras en inglés y siglas, escritas como suenan para una voz en español */
const SUENA=[[/p\. ?m\./g,'de la tarde'],[/a\. ?m\./g,'de la mañana'],[/(\d)\/(?=\d)/g,'$1, '],[/\b0\.(\d)(\d)\b/g,(m,a,b)=>'cero punto '+(a=='0'?'cero '+b:a+b)],[/\b911\b/g,'nueve, uno, uno'],[/\bBMV\b/g,'be eme uve'],[/\bABS\b/g,'a be ese'],[/\bBAC\b/g,'be a ce'],[/ALL WAY/g,'ol uéi'],[/WRONG WAY/g,'rong uéi'],[/ONE WAY/g,'uan uéi'],[/DO NOT ENTER/g,'du not énter'],[/DO NOT PASS/g,'du not pas'],[/NO TURN ON RED/g,'nou tern on red'],[/CENTER LANE ONLY/g,'sénter lein ounli'],[/RIGHT LANE CLOSED/g,'rait lein clousd'],[/ROAD WORK AHEAD/g,'roud uerk ajed'],[/DETOUR/g,'ditur'],[/YIELD/g,'yild'],[/\bSTOP\b/g,'estop'],[/\bMUST\b/g,'most'],[/\bICE\b/g,'ais'],[/\bRR\b/g,'erre erre'],[/Move Over/g,'muv óuver'],[/Regulatory/g,'régulatori'],[/hydroplaning/g,'jaidropleinin'],[/[«»()]/g,''],[/\b[A-ZÁÉÍÓÚÑ]{2,}\b/g,m=>m.toLowerCase()]];
const dicho=t=>SUENA.reduce((t,[a,b])=>t.replace(a,b),t);
/* Escoge la voz más natural que tenga el teléfono; las de juguete quedan al final */
const RARAS=/^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b|espeak/i;
const puntos=v=>{const n=v.name;return(/natural|premium|neural/i.test(n)?50:/enhanced|mejorad/i.test(n)?40:/siri/i.test(n)?35:/google/i.test(n)?30:/paulina|m[oó]nica|ang[eé]lica|marisol|juan|jorge|samantha|\bava\b/i.test(n)?25:0)-(RARAS.test(n)?60:0)-(!v.localService&&navigator.onLine===false?200:0)+({'es-US':10,'es-419':10,'es-MX':10,'es-ES':0,'en-US':10,'en-GB':0}[reg(v)]??5)};
const lista=l=>{const a=voices.filter(v=>reg(v).slice(0,2)==l).sort((a,b)=>puntos(b)-puntos(a)),b=a.filter(v=>!RARAS.test(v.name));return b.length?b:a};
const laVoz=l=>{const a=lista(l);return l=='es'&&a.find(v=>v.voiceURI==S.quien)||a[0]||null};
const pintaVoces=()=>{const e=$('#s8');if(!e)return;const a=lista('es');e.innerHTML='<option value="">La mejor disponible</option>'+a.map(v=>`<option value="${esc(v.voiceURI)}">${esc(v.name.replace(/\s*\(.*/,''))} (${esc(reg(v))})</option>`).join('');e.value=a.some(v=>v.voiceURI==S.quien)?S.quien:'';$('#sv').hidden=a.length>0};
lv();try{TTS?.addEventListener?.('voiceschanged',lv)}catch(e){}
const una=(t,l,rate)=>new Promise(res=>{const u=new SpeechSynthesisUtterance(l=='es'?dicho(t):t),v=laVoz(l);u.lang=v?reg(v):l+'-US';u.voice=v;u.rate=rate;
 let d=0,z;const f=()=>{if(!d){d=1;clearTimeout(z);res()}},tope=ms=>{clearTimeout(z);z=setTimeout(()=>{if(d)return;try{TTS.cancel()}catch(e){}f()},ms)};
 // Si la voz se traba, sigue sola. El límite cuenta desde que empieza a hablar.
 tope(15000);u.onstart=()=>{if(!d)tope(8000+t.length*250/rate)};u.onend=f;u.onerror=f;window._u=u;try{TTS.speak(u)}catch(e){f()}});
let vz=0,boton=null;
const limpia=()=>{document.querySelectorAll('.leyendo').forEach(x=>x.classList.remove('leyendo'));if(boton){boton.classList.remove('hablando');boton.innerHTML=I.snd+boton.dataset.l;boton=null}};
const callar=()=>{vz++;try{TTS?.cancel()}catch(e){}limpia()};
/* Lee por frases. «|» es la pausa para pensar que se elige en Ajustes y «~» un respiro corto */
const speak=async(t,{l='es',btn}={})=>{const ya=TTS&&(TTS.speaking||TTS.pending);callar();if(!TTS||!t)return;const k=vz;
 if(btn){boton=btn;btn.classList.add('hablando');btn.innerHTML=I.stop+'Detener'}
 if(ya){await espera(80);if(k!=vz)return}
 for(const p of t.split(/([|~])/)){if(p=='|'||p=='~'){await espera(p=='|'?Math.min(10,S.pausa)*1000:350);if(k!=vz)return;continue}
  const o=/^Opción ([A-D]):/.exec(p);document.querySelectorAll('.leyendo').forEach(x=>x.classList.remove('leyendo'));if(o)$('#opts')?.children['ABCD'.indexOf(o[1])]?.classList.add('leyendo');
  for(const f of p.replace(/([.?!])\s+(?=[¿¡«A-ZÁÉÍÓÚÑ])/g,'$1\n').split('\n')){if(!f.trim())continue;await una(f,l,l=='es'?S.vel:.85);if(k!=vz)return}}
 limpia()};
const lee=t=>S.voz?speak(t,{btn:$('#app .snd:not([data-en])')}):Promise.resolve();
let AC;const tone=ns=>{if(!S.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume?.();ns.forEach(([f,t,l])=>{const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.16,s);g.gain.exponentialRampToValueAtTime(.001,s+l);o.connect(g).connect(AC.destination);o.start(s);o.stop(s+l)})}catch(e){}};
const ding=()=>tone([[660,0,.15],[990,.1,.25]]),buzz=()=>tone([[230,0,.18],[180,.14,.25]]),fan=()=>tone([[523,0,.18],[659,.14,.18],[784,.28,.18],[1047,.42,.5]]);
const conf=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<46;i++){const c=document.createElement('div');c.className='conf';c.style.cssText=`left:${Math.random()*98}vw;background:${['#c1272d','#ffc629','#1a4f92','#17613c'][i%4]};animation-delay:${Math.random()*.8}s`;document.body.append(c);setTimeout(()=>c.remove(),3600)}};

/* ---------- Navegación ---------- */
const TABS=[['camino','Camino'],['repaso','Repaso'],['examen','Examen'],['senales','Señales'],['mas','Más']];
let tab='camino',gen=0,hash='';
const stop=()=>{gen++;callar();clearInterval(window._t);if($('#dlg').open)$('#dlg').close()};
const setH=h=>{hash=h;if(location.hash.slice(1)!=h)try{location.hash=h}catch(e){}};
const chrome=()=>{$('#tf').innerHTML=I.fire+live()+(live()==1?' día':' días');$('#tx').innerHTML=I.star+S.xp;$('#ts').innerHTML=I.id+pct()+'% dominado';
 $('#nav div').innerHTML=TABS.map(([k,t])=>`<button data-tab="${k}" ${k==tab?'aria-current="page"':''}>${I[k]}${t}</button>`).join('')};
const go=t=>{stop();tab=t;setH(t);document.body.classList.remove('playing');chrome();({camino,repaso,examen,senales,mas})[t]();scrollTo(0,0)};
$('#nav').onclick=e=>{const b=e.target.closest('[data-tab]');if(b)go(b.dataset.tab)};
/* El botón «atrás» del teléfono vuelve a la pantalla anterior en vez de cerrar la app */
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h!=hash)go(TABS.some(t=>t[0]==h)?h:tab)});
const play=(h,k='leccion')=>{document.body.classList.add('playing');setH(k);app.innerHTML='<div class="w">'+h+'</div>';scrollTo(0,0)};
const barra=p=>`<div class="bar"><button data-x aria-label="Salir">×</button><div role="progressbar" aria-label="Avance" aria-valuenow="${Math.round(p)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div></div>`;
const sound=(t,l='Escuchar',en)=>`<button class="snd" data-l="${l}" data-say="${esc(t)}" ${en?'data-en':''}>${I.snd}${l}</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)b==boton?callar():speak(b.dataset.say,{l:'en'in b.dataset?'en':'es',btn:b});if(e.target.closest('[data-x]'))go(tab)});

/* ---------- Camino ---------- */
function camino(){const next=LEC.find(l=>!S.ls[l.id]),done=LEC.filter(l=>S.ls[l.id]).length,x=20+done/LEC.length*232;
 let plan=next?`Lección ${done+1} de ${LEC.length}. Dura unos 4 minutos.`:'¡Terminaste el camino! Ahora repasa y haz exámenes de práctica.';
 if(S.date&&next){const d=Math.round((new Date(S.date+'T12:00')-new Date(day()+'T12:00'))/864e5),n=Math.ceil((LEC.length-done)/Math.max(1,d-5));if(d>0)plan=`${d==1?'Falta 1 día':`Faltan ${d} días`} para tu examen. Haz ${n} ${n==1?'lección':'lecciones'} al día y llegas con tiempo para repasar.`;else if(d==0)plan='¡Hoy es tu examen! Respira y lee cada pregunta con calma.'}
 const maiz=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0V-22" stroke="#2f7a34" stroke-width="3"/><path d="M0-6c-8-1-10-7-11-12 7 1 11 5 11 12zM0-10c8-1 10-7 11-12-7 1-11 5-11 12z" fill="#3f9443"/><path d="M-2.500-20c0-7 5-7 5 0v6h-5z" fill="#ffc629"/></g>`;
 app.innerHTML=`<div class="hero"><div class="w"><h1>Rumbo a la Licencia</h1><p>${S.name?'¡Vamos, '+esc(S.name)+'! ':''}${plan}</p></div>
 <svg viewBox="0 0 400 200" role="img" aria-label="Rubí, la cardenal, maneja hacia Indianápolis entre campos de maíz. Llevas ${pct()} por ciento"><circle cx="92" cy="52" r="30" fill="#ffc629"/><path d="M150 40c4-12 20-12 24-2 12-4 18 10 6 12h-34c-8-2-6-11 4-10z" fill="#fff" opacity=".9"/>
 <g fill="#7fa3c4"><path d="M262 60h22v62h-22zM288 42h18v80h-18zM349 52h20v70h-20zM373 70h20v52h-20z"/><path d="M293 42V26h8v16z"/></g><g><path d="M322 122l3-66h10l3 66z" fill="#efe6d2"/><path d="M330 56h5l3 66h-8z" fill="#d6c9ac"/><path d="M322 56h16v5h-16zM325 47h10v9h-10z" fill="#c9b98f"/><path d="M328 47c0-6 1-9 2-13 1 4 2 7 2 13z" fill="#4d8a7c"/><path d="M314 116h32v7h-32z" fill="#c9b98f"/></g>
 <path d="M0 116c80-14 180-10 260-4s110 2 140 0v90H0z" fill="#8cc06c"/><path d="M0 134c90-14 200-10 400-2v70H0z" fill="#6daa54"/>
 <g transform="translate(168 84)"><path d="M0 14 14 0l16 0 14 14v30H0z" fill="#b3262e"/><path d="M-3 15 13-2h18l16 17" fill="none" stroke="#fff" stroke-width="3"/><path d="M14 24h16v20H14z" fill="#8a1a21" stroke="#fff" stroke-width="2"/><path d="m14 24 16 20M30 24 14 44" stroke="#fff" stroke-width="2"/><path d="M50 12c0-9 14-9 14 0v32H50z" fill="#dfe6ea"/><path d="M50 12c0-9 14-9 14 0z" fill="#aebbc4"/></g>
 ${[10,30,50,70,90,110,130].map((x,i)=>maiz(x,148-i%2*3,1)).join('')}
 <path d="M0 158c130-14 270-14 400-4v48H0z" fill="#434b50"/><path d="M0 160c130-14 270-14 400-4" stroke="#fff" stroke-width="2.500" fill="none"/><path d="M0 182c130-10 270-10 400-3" stroke="#ffc629" stroke-width="3.500" stroke-dasharray="18 13" fill="none"/>
 <g transform="translate(364 118)"><path d="M14 30v14" stroke="#7b858b" stroke-width="3"/><rect width="30" height="30" rx="3" fill="#00694a" stroke="#fff" stroke-width="1.500"/>${T('BMV',15,19,11,22,'#fff')}</g>
 <g transform="translate(${x} 142)"><g class="bob"><g transform="translate(23 -20) scale(.31)">${rubi().replace(/<svg[^>]*>|<\/svg>/g,'')}</g><path d="M0 18c0-7 6-9 14-9h42c10 0 18 3 18 11v8H0z" fill="#1a4f92"/><path d="M0 22h74v6H0z" fill="#0e3263"/><path d="M50 9l-6-13" stroke="#cfe8f7" stroke-width="3" stroke-linecap="round"/><path d="M69 15h5v5h-5z" fill="#ffe99a"/></g><circle cx="16" cy="29" r="8" fill="#14181b"/><circle cx="58" cy="29" r="8" fill="#14181b"/><circle cx="16" cy="29" r="3.500" fill="#cfd6d8"/><circle cx="58" cy="29" r="3.500" fill="#cfd6d8"/></g></svg></div>
 ${U.map(u=>{const f=u.L.every(l=>S.ls[l.id]);return`<section class="unit" style="background:${u.c}"><div class="w"><div class="hd"><div><h2>${u.t}</h2><p>${f?'¡Tramo completo!':u.s}</p></div>${svg(SEN[u.d],'0 0 100 100')}</div><div class="path">${u.L.map((l,j)=>{const st=S.ls[l.id],now=l==next;return`<button class="stop ${st?'done':''} ${now?'now':''}" data-l="${l.id}"><i><b>${j+1}</b></i><span><b>${now?'Empezar':st?'Repetir':'Lección '+(j+1)}</b>${st?`<span class="stars" role="img" aria-label="${st} de 3 estrellas">${'★'.repeat(st)+'☆'.repeat(3-st)}</span>`:l.qs.length+' preguntas'}</span>${now?rubi('hi','bob'):''}</button>`}).join('')}</div></div></section>`}).join('')}
 <section class="meta"><div class="w col cen">${rubi('yay').replace('<svg','<svg width="150"')}<h2>Tu licencia</h2><p>${next?'Aquí te espera Rubí. Cuando apruebes dos exámenes completos seguidos, estás lista.':'¡Llegaste! Haz un examen completo para ver si estás lista.'}</p></div></section>`;
 app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>leccion(LEC.find(l=>l.id==b.dataset.l)))}

/* ---------- Lecciones ---------- */
/* Señales que se pueden reconocer entre otras: tienen un dibujo propio y un significado corto */
const dibujo=q=>q.s&&q.q==Q0&&q.id!='s60'&&!!SEN[q.g];
function leccion(l){const u=U.find(u=>u.L.includes(l)),st=[],rep=!!S.ls[l.id];
 l.qs.forEach(q=>{if(!rep||!box(q.id)||!S.b[q.id][2])st.push({t:ensena,q});st.push({t:elige,q})});
 const dib=shuf(l.qs.filter(dibujo)),m=shuf(l.qs);
 if(dib.length>2){st.push({t:parejas,qs:dib.slice(0,4)});dib.slice(0,3).forEach(q=>st.push({t:cual,q}))}else m.slice(0,3).forEach(q=>st.push({t:verdad,q}));
 corre(st,r=>{const s=r.err==0?3:r.err<3?2:1,nueva=!rep;S.ls[l.id]=Math.max(S.ls[l.id]||0,s);const tramo=nueva&&u.L.every(x=>S.ls[x.id]),xp=10+s*5;win(xp);fin(tramo?`¡Tramo completo: ${u.t}!`:'¡Lección completada!',xp,s,r,tramo?u:null)})}
function fin(t,xp,s,r,u){fan();conf();play(`<div class="col cen" style="padding-top:26px">${u?svg(SEN[u.d],'0 0 100 100').replace('<svg','<svg width="150"'):rubi('yay','bob').replace('<svg','<svg width="180"')}<h1>${t}</h1>${s?`<div style="font-size:52px;line-height:1;color:#e59e1b" role="img" aria-label="${s} de 3 estrellas">${'★'.repeat(s)+'☆'.repeat(3-s)}</div>`:''}<div class="num"><div class="box"><b>+${xp}</b>puntos</div><div class="box"><b>${live()}</b>${live()==1?'día seguido':'días seguidos'}</div><div class="box"><b>${r.good}</b>${r.good==1?'acierto':'aciertos'}</div></div><button class="big" data-x>Continuar</button></div>`)}

function corre(steps,end){stop();const g=gen,r={err:0,good:0},seen={};let i=0;
 const next=()=>{if(g!=gen)return;callar();if(i>=steps.length){stop();return end(r)}const s=steps[i++];s.t(s,res,barra(100*(i-1)/steps.length),next)};
 const res=(s,ok)=>{if(g!=gen)return;if(ok){r.good++;ding()}else{r.err++;buzz();steps.push({...s,t:s.t==verdad?elige:s.t})}
  const q=s.q;if(!(q.id in seen)||!ok){mark(q.id,ok);seen[q.id]=ok}
  const f=document.createElement('div');f.className='fb '+(ok?'y':'n');f.setAttribute('role','status');
  f.innerHTML=`<div class="tip">${rubi(ok?'yay':'no')}<h3>${ok?['¡Muy bien!','¡Eso es!','¡Excelente!','¡Así se hace!'][Math.random()*4|0]:'Casi. La volvemos a ver al final.'}</h3></div>${ok?'':`<p><b>${esc(q.a)}</b></p>`}<p class="sm">${esc(q.t)}</p><button class="big ${ok?'':'red'}" id="nx">Continuar</button>`;
  $('#foot').replaceChildren(f);$('#nx').onclick=next;f.scrollIntoView({behavior:'smooth',block:'end'});if(!ok)lee(q.a+'. '+q.t)};
 next()}

const ingles=q=>S.en?`<p lang="en">${esc(q.en)}</p>`:'';
function ensena(s,res,b,next){const q=s.q;play(`${b}<div class="col"><p class="kind">${q.s?'Señal nueva':'Regla nueva'}</p>${pinta(q)}<h2 class="q">${esc(q.q)}</h2><div class="ans"><b>${esc(q.a)}</b>${ingles(q)}</div><div class="row">${sound(q.q+'|'+q.a+'.~'+q.t)}${S.en?sound(q.en,'En inglés',1):''}</div><div class="box tip">${rubi()}<p>${esc(q.t)}</p></div><button class="big" id="nx">Entendido</button></div>`);$('#nx').onclick=next;lee(q.q+'|'+q.a)}
const LET='ABCD',conLetra=o=>o.map((t,i)=>`Opción ${LET[i]}: ${t}.`).join('~');
const botones=o=>o.map((t,i)=>`<button class="opt" data-i="${i}"><u>${LET[i]}</u><span>${esc(t)}</span></button>`).join('');
/* Marca la opción tocada, enseña la correcta y sigue */
const resuelve=(sel,bien,cb)=>{const d=$(sel);d.onclick=e=>{const b=e.target.closest('.opt');if(!b||d.dataset.k)return;d.dataset.k=1;callar();const n=+b.dataset.i;[...d.children].forEach((x,i)=>{x.classList.add(i==bien?'ok':i==n?'no':'gone');x.disabled=true});cb(n==bien)}};
function elige(s,res,b){const q=s.q,o=shuf([q.a,...q.d]);play(`${b}<div class="col"><p class="kind">Elige la respuesta</p>${pinta(q)}<h2 class="q">${esc(q.q)}</h2><div class="row">${sound(q.q+'|'+conLetra(o))}</div><div id="opts" class="col" style="gap:10px">${botones(o)}</div><div id="foot"></div></div>`);resuelve('#opts',o.indexOf(q.a),ok=>res(s,ok));lee(S.leer?q.q+'|'+conLetra(o):q.q)}
function verdad(s,res,b){const q=s.q,v=Math.random()<.5,t=v?q.a:q.d[Math.random()*3|0];play(`${b}<div class="col"><p class="kind">¿Verdad o mentira?</p>${pinta(q)}<h2 class="q">${esc(q.q)}</h2><div class="ans"><b>${esc(t)}</b></div><div class="row">${sound(q.q+'|'+t)}</div><div class="dos" id="opts"><button class="opt" data-i="0">Verdad</button><button class="opt" data-i="1">Mentira</button></div><div id="foot"></div></div>`);resuelve('#opts',v?0:1,ok=>res(s,ok));lee(S.leer?q.q+'|'+t:q.q)}
function cual(s,res,b){const q=s.q,o=shuf([q,...shuf(Q.filter(x=>dibujo(x)&&x.u==q.u&&x!=q)).slice(0,3)]);play(`${b}<div class="col"><p class="kind">Encuentra la señal</p><h2 class="q">${esc(q.a)}</h2><div class="row">${sound(q.a)}</div><div class="dos cual" id="opts">${o.map((x,i)=>`<button class="opt" data-i="${i}" aria-label="Señal ${LET[i]}">${svg(SEN[x.g],'0 0 100 100')}</button>`).join('')}</div><div id="foot"></div></div>`);resuelve('#opts',o.indexOf(q),ok=>res(s,ok));lee(q.a)}
function parejas(s,res,b,next){const P=s.qs,L=shuf(P),R=shuf(P),g=gen;play(`${b}<div class="col"><p class="kind">Une cada pareja</p><h2>Señal con significado</h2><div class="dos" id="par">${L.map((p,i)=>`<button class="opt" data-s="0" data-k="${p.id}" aria-label="Señal ${i+1}">${svg(SEN[p.g],'0 0 100 100')}</button><button class="opt" data-s="1" data-k="${R[i].id}">${esc(R[i].a)}</button>`).join('')}</div></div>`);
 let sel=null,left=P.length;$('#par').onclick=e=>{const x=e.target.closest('.opt');if(!x||x.classList.contains('ok'))return;if(!sel||sel.dataset.s==x.dataset.s){const mismo=sel==x;sel?.classList.remove('on');sel=mismo?null:x;if(sel)sel.classList.add('on');return}
  const a=sel;sel=null;a.classList.remove('on');if(a.dataset.k==x.dataset.k){[a,x].forEach(y=>y.classList.add('ok'));ding();if(!--left)setTimeout(()=>g==gen&&next(),650)}else{buzz();[a,x].forEach(y=>{y.classList.add('no');setTimeout(()=>y.classList.remove('no'),500)})}}}

/* ---------- Repaso ---------- */
function repaso(){const d=due(),w=weak(),n=Object.keys(S.b).length;
 app.innerHTML=`<div class="hero" style="padding:14px 0 18px"><div class="w tip" style="grid-template-columns:110px 1fr">${rubi(d.length?'hi':'yay').replace('<svg','<svg style="width:110px;height:110px"')}<div><h1>Repaso</h1><p>${d.length?(d.length==1?'Hay 1 pregunta que ya toca refrescar.':`Hay ${d.length} preguntas que ya toca refrescar.`):n?'Hoy no tienes nada pendiente. ¡Qué memoria!':'Haz tu primera lección y aquí te guardo lo que toca repasar.'}</p></div></div></div>
 <div class="w col" style="padding-top:20px"><button class="big" id="r1" ${d.length?'':'disabled'}>Repasar ahora</button><p class="soft sm">Cada pregunta vuelve justo antes de que se te olvide: al otro día, a los 2, a los 4, a los 8 y a los 16.</p>
 <div class="box col"><h3>Reto de un minuto</h3><p>¿Cuántas contestas en 60 segundos? Tu récord: ${S.rec}.</p><button class="big red" id="r2">Empezar el reto</button></div>
 <div class="box col"><h3>Las que más te cuestan</h3>${w.length?w.slice(0,8).map(ficha).join('')+(w.length>8?`<p class="soft sm">Y ${w.length-8} más.</p>`:'')+'<button class="big alt" id="r3">Practicar solo estas</button>':'<p class="soft">Todavía ninguna. Aquí aparecen las que falles.</p>'}</div></div>`;
 const mk=l=>corre(shuf(l).slice(0,10).map(q=>({t:dibujo(q)&&Math.random()<.4?cual:Math.random()<.3?verdad:elige,q})),r=>{win(10);fin('¡Repaso listo!',10,0,r)});
 $('#r1').onclick=()=>mk(due());$('#r2').onclick=reto;if($('#r3'))$('#r3').onclick=()=>mk(weak())}
const ficha=q=>`<details><summary>${esc(q.q==Q0?q.a:q.q)}</summary><div>${pinta(q)}${q.q==Q0?'':`<p><b>${esc(q.a)}</b></p>`}<p lang="en" class="soft">${esc(q.en)}</p><p>${esc(q.t)}</p><div class="row">${sound((q.q==Q0?'':q.q+'|')+q.a+'.~'+q.t)}</div><p class="soft sm">Manual del BMV, página ${q.p}</p></div></details>`;
function reto(){stop();const g=gen;let t=60,ok=0,pool=[];play(`<div class="bar"><button data-x aria-label="Salir">×</button><div><i id="tb" style="width:100%"></i></div><b id="tc" style="font-size:24px" aria-label="Aciertos">0</b></div><div id="rz" class="col"></div>`);
 const nx=()=>{if(g!=gen)return;if(!pool.length)pool=shuf(Q);const q=pool.pop(),o=shuf([q.a,q.d[Math.random()*3|0]]);$('#rz').innerHTML=`${pinta(q)}<h2 class="q">${esc(q.q)}</h2><div id="opts" class="col" style="gap:10px">${botones(o)}</div>`;scrollTo(0,0);resuelve('#opts',o.indexOf(q.a),y=>{if(y){ok++;ding();$('#tc').textContent=ok}else buzz();setTimeout(nx,y?350:1400)})};nx();
 window._t=setInterval(()=>{t--;if($('#tb'))$('#tb').style.width=t/.6+'%';if(t<=0){stop();const nr=ok>S.rec;S.rec=Math.max(S.rec,ok);win(ok);fin(nr?'¡Nuevo récord!':'¡Se acabó el tiempo!',ok,0,{good:ok})}},1000)}

/* ---------- Examen de práctica ---------- */
const PIDE=n=>Math.ceil(n*.8-1e-9);
const TIPOS={corto:[6,10],largo:[16,34]};
// Los 16 temas del examen de práctica que publica el BMV, en su mismo orden.
const OFICIAL=['s11','s15','s12','s58','s39','s13','r09','r11','r55','r74','r25','r46','r45','r76','r75','r84'],PDF='https://www.in.gov/dA/4122bd18c8/practice-knowledge-exam.pdf?language_id=1';
function examen(){const c=S.cur,seg=(()=>{let n=0;for(const e of [...S.ex].reverse()){if(e.k!='largo')continue;if(!e.ok)break;n++}return n})();
 app.innerHTML=`<div class="hero" style="padding:14px 0 18px"><div class="w tip" style="grid-template-columns:110px 1fr">${rubi().replace('<svg','<svg style="width:110px;height:110px"')}<div><h1>Examen</h1><p>${seg>1?`Llevas ${seg} exámenes completos aprobados seguidos. ¡Estás lista!`:'Como en el BMV: señales primero, reglas después.'}</p></div></div></div>
 <div class="w col" style="padding-top:20px">${c?`<button class="big red" id="e0">Continuar: pregunta ${c.i+1} de ${c.p.length}</button>`:''}
 <button class="big ${c?'alt':''}" id="e1">Examen completo, 50 preguntas</button><button class="big alt" id="e2">Examen corto, 16 preguntas</button><button class="big alt" id="e3">Práctica del BMV, 16 preguntas</button>
 <p class="soft sm">La práctica del BMV tiene los mismos 16 temas del examen de muestra oficial, dichos en español sencillo. <a href="${PDF}" target="_blank" rel="noopener">Ver el original en inglés</a></p>
 <p>Hay que sacar <b>80% en señales y 80% en reglas</b>. Si fallas una parte, no se aprueba, aunque la otra esté perfecta.</p><p class="soft sm">Las respuestas se ven al final. Puedes salir y seguir después donde quedaste.${c?' Si empiezas uno nuevo, el pendiente se borra.':''}</p>
 ${S.ex.length?`<div class="box"><h3>Tus últimos exámenes</h3>${S.ex.slice(-6).reverse().map(e=>`<p>${e.f.split('-').reverse().join('/')} · señales ${e.s[0]}/${e.s[1]}, reglas ${e.r[0]}/${e.r[1]} · <b class="${e.ok?'buena':'mala'}">${e.ok?'Aprobado':'Falta un poco'}</b></p>`).join('')}</div>`:''}</div>`;
 const hojas=l=>l.map(id=>[id,shuf([0,1,2,3]),-1]),nuevo=k=>{const toma=(f,n)=>shuf(Q.filter(q=>q.s==f)).slice(0,n).map(q=>q.id);S.cur={k,i:0,p:hojas(k=='oficial'?OFICIAL:[...toma(true,TIPOS[k][0]),...toma(false,TIPOS[k][1])])};save();hoja()};
 if(c)$('#e0').onclick=hoja;$('#e1').onclick=()=>nuevo('largo');$('#e2').onclick=()=>nuevo('corto');$('#e3').onclick=()=>nuevo('oficial')}
function hoja(){stop();const c=S.cur,n=c.p.length,x=c.p[c.i],q=by[x[0]],tx=[q.a,...q.d],o=x[1].map(k=>tx[k]);
 play(`<div class="bar"><button data-x aria-label="Salir y seguir después">×</button><div role="progressbar" aria-label="Avance" aria-valuenow="${c.i+1}" aria-valuemin="1" aria-valuemax="${n}"><i style="width:${100*c.i/n}%"></i></div><b>${c.i+1} de ${n}</b></div><div class="col"><p class="kind">${q.s?'Parte 1: señales':'Parte 2: reglas'}</p>${pinta(q)}<h2 class="q">${esc(q.q)}</h2><div class="row">${sound(q.q+'|'+conLetra(o))}</div><div id="opts" class="col" style="gap:10px" role="radiogroup" aria-label="Respuestas">${botones(o)}</div><div class="row"><button class="big alt" id="an" style="flex:1;width:auto" ${c.i?'':'disabled'}>Anterior</button><button class="big" id="si" style="flex:1.4;width:auto">${c.i==n-1?'Terminar':'Siguiente'}</button></div></div>`,'prueba');
 const op=[...$('#opts').children],dr=()=>{op.forEach((b,i)=>{b.setAttribute('role','radio');b.setAttribute('aria-checked',x[1][i]==x[2]);b.classList.toggle('on',x[1][i]==x[2])});$('#si').disabled=x[2]<0};dr();
 $('#opts').onclick=e=>{const b=e.target.closest('.opt');if(b){x[2]=x[1][+b.dataset.i];save();dr()}};
 $('#an').onclick=()=>{c.i--;save();hoja()};$('#si').onclick=()=>{if(c.i<n-1){c.i++;save();hoja()}else nota()}}
function nota(){stop();const c=S.cur,h=c.p.map(x=>({q:by[x[0]],ok:x[2]==0,r:x[2]})),pa=f=>{const l=h.filter(x=>x.q.s==f);return[l.filter(x=>x.ok).length,l.length]},s=pa(true),r=pa(false),ok=s[0]>=PIDE(s[1])&&r[0]>=PIDE(r[1]),mal=h.filter(x=>!x.ok);
 h.forEach(x=>mark(x.q.id,x.ok));S.ex.push({f:day(),k:c.k,s,r,ok});S.ex=S.ex.slice(-30);S.cur=null;win(ok?30:15);if(ok){fan();conf()}
 const bar=(t,p)=>`<div class="parte ${p[0]>=PIDE(p[1])?'':'mal'}"><p><b>${t}: ${p[0]} de ${p[1]}</b> · se pasa con ${PIDE(p[1])}</p><div><i style="width:${100*p[0]/p[1]}%"></i></div></div>`;
 play(`<div class="col" style="padding-top:24px"><div class="tip" style="grid-template-columns:110px 1fr">${rubi(ok?'yay':'hi').replace('<svg','<svg style="width:110px;height:110px"')}<div><h1>${ok?'¡Aprobado!':'Vas por buen camino'}</h1><p>${ok?'Pasaste las dos partes.':s[0]<PIDE(s[1])&&r[0]<PIDE(r[1])?'Hay que reforzar señales y reglas.':s[0]<PIDE(s[1])?'Las reglas, bien. Refuerza las señales.':'Las señales, bien. Refuerza las reglas.'}</p></div></div>${bar('Señales',s)}${bar('Reglas',r)}
 ${mal.length?`<div class="box"><h3>${mal.length==1?'La que fallaste':`Las ${mal.length} que fallaste`}</h3>${mal.map(({q,r})=>`<div class="fallo ${q.g?'':'sin'}">${mini(q)}<div><p><b>${esc(q.q)}</b></p><p class="mala">Marcaste: ${esc(q.d[r-1])}</p><p class="buena">Correcta: ${esc(q.a)}</p><p class="sm">${esc(q.t)}</p></div></div>`).join('')}</div><button class="big" id="pr">Practicar las que fallé</button><button class="big alt" data-x>Listo</button>`:'<button class="big" data-x>Listo</button>'}</div>`);
 if(mal.length)$('#pr').onclick=()=>corre(shuf(mal).slice(0,10).map(x=>({t:elige,q:x.q})),r=>{win(10);fin('¡Práctica lista!',10,0,r)})}

/* ---------- Galería de señales ---------- */
let grupo=-1;
function senales(){const F=[['Todas',-1],...U.slice(0,4).map((u,i)=>[['Colores y formas','Mandan','Avisan','Escuela, tren y obras'][i],i])],l=Q.filter(q=>q.s&&(grupo<0||q.u==grupo));
 app.innerHTML=`<div class="w col" style="padding-top:18px"><h1>Señales</h1><p>Toca una para ver qué significa y oírla.</p><div class="chips">${F.map(([t,i])=>`<button data-f="${i}" aria-pressed="${i==grupo}">${t}</button>`).join('')}</div><div class="gal">${l.map(q=>`<button data-q="${q.id}">${svg(SEN[q.g],'0 0 100 100')}<span>${esc(q.a)}</span></button>`).join('')}</div></div>`;
 $('.chips').onclick=e=>{const b=e.target.closest('[data-f]');if(b){grupo=+b.dataset.f;senales()}};
 $('.gal').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const q=by[b.dataset.q],d=$('#dlg');d.innerHTML=`<div class="col">${pinta(q)}${q.q==Q0?'':`<p>${esc(q.q)}</p>`}<h2>${esc(q.a)}</h2><p lang="en" class="soft">${esc(q.en)}</p><p>${esc(q.t)}</p><div class="row">${sound(q.a+'. '+q.t)}${sound(q.en,'En inglés',1)}</div><button class="big" id="cz">Cerrar</button></div>`;d.onclose=callar;d.showModal();$('#cz').onclick=()=>d.close()}}
$('#dlg').onclick=e=>{if(e.target==$('#dlg'))$('#dlg').close()};$('#dlg').addEventListener('close',()=>{try{TTS?.cancel()}catch(e){}});

/* ---------- Más ---------- */
const NUMEROS=[['Velocidades en millas por hora, sin otro letrero',[['70','Interestatal en el campo'],['60','Carretera estatal dividida, en el campo'],['55','Interestatal en la ciudad, estatal sin dividir y caminos del condado'],['30','La mayoría de los vecindarios'],['15','Callejones'],['−10','Zona de obras, o al pasar un vehículo parado con luces si no puedes cambiar de carril']]],
 ['Distancias',[['3 pies','Al rebasar una bicicleta'],['15 pies','De un hidrante, para estacionar'],['100 pies','No rebasar cerca de cruces, trenes, puentes y túneles'],['200 pies','Bajar las luces altas detrás de otro carro'],['500 pies','Bajar las luces altas si viene uno de frente'],['400 pies','O más, para que pare un camión cargado a 55']]],
 ['Tiempo, edad y ley',[['2 a 3 s','Detrás de un carro'],['3 a 4 s','Detrás de una motocicleta'],['8 años','Hasta cumplirlos, silla o asiento elevado'],['0.08','Límite de alcohol en la sangre'],['1 año','Sin licencia por negarte a la prueba de alcohol'],['80%','Para aprobar cada parte del examen']]]];
function mas(){let c=0;const op=(l,v)=>l.map(([a,b])=>`<option value="${a}" ${a==v?'selected':''}>${b}</option>`).join('');app.innerHTML=`<div class="w col" style="padding-top:18px"><h1>Más formas de aprender</h1>
 <div class="box col" style="background:#7a1a22;color:#fff;border:0"><h3>Manos libres</h3><p>Como un programa de radio: oyes la pregunta, piensas y luego oyes la respuesta. Para cocinar o descansar la vista. Mientras manejas, no.</p><button class="big alt" id="m1">Poner a sonar</button></div>
 <h2>Los números que hay que saber</h2>${NUMEROS.map(([t,l])=>`<details><summary>${t}</summary><div class="nums">${l.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div></details>`).join('')}
 <h2>El día del examen</h2><div class="box"><ul class="lista"><li><b>Pídelo en español.</b> El BMV ofrece el examen escrito en español.</li><li>No hace falta cita. Llega por lo menos 30 minutos antes de que cierre la oficina.</li><li>Lleva tus documentos: identidad, estatus legal, Seguro Social y dos pruebas de que vives en Indiana. Confirma tu lista en el BMV.</li><li><b>Nuevo en 2027:</b> una ley permite hacer el examen escrito por internet desde el 1 de enero, con una prueba aprobada por el BMV. Al 26 de diciembre de 2026 no encontramos los detalles. Pregunta en el BMV antes de ir, y no pagues en páginas que no sean suyas.</li><li>También te revisan la vista. Si usas lentes para manejar, llévalos.</li><li>Si no pasas, puedes volver el próximo día laborable.</li><li>Con el permiso puedes practicar si a tu lado va alguien con licencia de 25 años o más, o tu esposo o esposa con licencia, de 21 o más.</li><li>Después viene el examen de manejo. El manual pide 50 horas de práctica anotadas, 10 de ellas de noche. Pregunta en el BMV si te aplica.</li></ul><p style="margin-top:12px">Teléfono del BMV: <a href="tel:+18886926841">888-692-6841</a><br><a href="https://www.in.gov/bmv/">in.gov/bmv</a></p></div>
 <h2>Las ${Q.length} preguntas</h2><input id="bq" type="search" placeholder="Buscar: rotonda, luces, stop…" aria-label="Buscar pregunta"><div id="bl"></div>
 <h2>La voz</h2><div class="box col"><label class="ck"><input type="checkbox" id="s3" ${S.voz?'checked':''}>Leer las preguntas en voz alta</label><label class="ck"><input type="checkbox" id="s6" ${S.leer?'checked':''}>Leer también las respuestas</label><label>Pausa entre la pregunta y las respuestas<select id="s9">${op([[0,'Sin pausa'],[2,'Corta, 2 segundos'],[3,'Normal, 3 segundos'],[6,'Larga, 6 segundos']],S.pausa)}</select></label><label>Velocidad<select id="s10">${op([[.78,'Despacio'],[.92,'Normal'],[1.08,'Rápido']],S.vel)}</select></label><label>Quién lee<select id="s8"></select></label><p id="sv" class="sm" hidden>Este teléfono no tiene una voz en español. Se descarga gratis en los ajustes del teléfono.</p><div class="row">${sound('¿Qué debes hacer ante una luz roja que parpadea?|Opción A: Parar y seguir cuando sea seguro.~Opción B: Acelerar.','Probar la voz')}</div></div>
 <h2>Ajustes</h2><div class="box col"><label>Tu nombre<input id="s1" value="${esc(S.name)}" placeholder="¿Cómo te llamas?" autocomplete="given-name"></label><label>Fecha de tu examen, si ya la tienes<input id="s2" type="date" value="${esc(S.date)}"></label><label class="ck"><input type="checkbox" id="s4" ${S.en?'checked':''}>Mostrar también la frase en inglés</label><label class="ck"><input type="checkbox" id="s5" ${S.snd?'checked':''}>Sonidos del juego</label></div>
 <div class="box col sm"><h3>De dónde salen las preguntas</h3><p>Las reglas y señales salen del <a href="https://www.in.gov/bmv/licenses-permits-ids/files/drivers-manual.pdf">manual oficial del conductor de Indiana</a>, capítulos 5 a 8, revisado el 26 de diciembre de 2026. Cada pregunta dice su página.</p><p>El BMV no publica las preguntas exactas del examen ni cuántas son; varias guías hablan de unas 50. Sí publica un <a href="${PDF}" target="_blank" rel="noopener">examen de muestra</a> de 16. Aquí están escritas de nuevo, con los mismos temas. Los trucos son de esta app.</p><p>Esta app es para practicar. No es del BMV.</p><button class="big alt" id="s7">Empezar de cero</button></div></div>`;
 let todas=false;const li=()=>{const t=flat($('#bq').value.trim()),l=Q.filter(q=>!t||flat([q.q,q.a,q.en,q.t].join(' ')).includes(t));$('#bl').innerHTML=l.slice(0,t||todas?999:5).map(ficha).join('')+(l.length?'':'<p class="soft" style="padding:12px 0">No encontré nada con esa palabra. Prueba con otra.</p>')+(t||todas?'':'<button class="big alt" id="va" style="margin-top:14px">Ver todas</button>');if($('#va'))$('#va').onclick=()=>{todas=true;li()}};
 li();$('#bq').oninput=li;$('#m1').onclick=radio;
 $('#s1').onchange=e=>{S.name=e.target.value.trim();save()};$('#s2').onchange=e=>{S.date=e.target.value;save()};
 [['#s3','voz'],['#s4','en'],['#s5','snd'],['#s6','leer']].forEach(([s,k])=>$(s).onchange=e=>{S[k]=e.target.checked;save()});
 pintaVoces();$('#s8').onchange=e=>{S.quien=e.target.value;save()};$('#s9').onchange=e=>{S.pausa=+e.target.value;save()};$('#s10').onchange=e=>{S.vel=+e.target.value;save()};
 $('#s7').onclick=e=>{if(!c){c=1;e.target.textContent='¿Segura? Toca otra vez para borrar tu progreso';return}S=NUEVO();save();go('camino')}}

function radio(){stop();const g=gen,L=shuf(Q.filter(q=>!q.g));let i=0,on=true,tk=0,lock;const wait=ms=>new Promise(r=>setTimeout(r,ms));
 try{navigator.wakeLock?.request('screen').then(l=>{if(g==gen)lock=l;else l.release()}).catch(()=>{})}catch(e){}
 play(`<div class="bar"><button data-x aria-label="Salir">×</button><b>Manos libres</b></div><div class="col">${rubi('hi','bob').replace('<svg','<svg width="150" style="margin:auto"')}<p class="kind" id="k1"></p><h2 class="q" id="k2"></h2><div class="ans" id="k4" style="visibility:hidden"><b></b><p></p></div><div class="row"><button class="big" id="pp" style="flex:1;width:auto">Pausa</button><button class="big alt" id="sg" style="flex:1;width:auto">Siguiente</button></div><p class="soft sm">Deja la pantalla encendida: si el teléfono se bloquea, la voz se detiene.</p></div>`);
 const loop=async()=>{const k=++tk,al=()=>g==gen&&k==tk&&on;while(al()){const q=L[i%L.length],a=$('#k4');$('#k1').textContent=`Pregunta ${i%L.length+1} de ${L.length}`;$('#k2').textContent=q.q;a.style.visibility='hidden';a.children[0].textContent=q.a;a.children[1].textContent=q.t;
   await speak(q.q);if(!al())break;await wait(Math.max(4,S.pausa)*1000);if(!al())break;a.style.visibility='';await speak(q.a);if(!al())break;await wait(400);if(!al())break;await speak(q.t);if(!al())break;await wait(TTS?1500:5000);if(!al())break;i++}
  if(g!=gen)try{lock?.release()}catch(e){}};loop();
 $('#pp').onclick=e=>{on=!on;e.target.textContent=on?'Pausa':'Seguir';if(on)loop();else{tk++;callar()}};
 $('#sg').onclick=()=>{i++;on=true;$('#pp').textContent='Pausa';callar();loop()}}

go(TABS.some(t=>t[0]==location.hash.slice(1))?location.hash.slice(1):'camino');
/* Sin internet: guarda la última versión vista (solo en la página pública) */
if(/github\.io$/.test(location.hostname)&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
