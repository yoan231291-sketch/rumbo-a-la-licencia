/* Señales y escenas dibujadas en SVG (lienzo de 100 × 100).
   Referencia: Indiana Driver's Manual, capítulo 6, páginas 27 a 33. */
const COL={am:'#fdd000',na:'#f58220',li:'#cfe32b',ro:'#b01c2e',ve:'#00694a',az:'#0b4ea2',ca:'#6b3f1d',ne:'#141414',bl:'#ffffff'};

/* Letras de carretera. w fija el ancho para que el texto nunca se salga de la señal. */
const T=(t,x,y,s,w,f=COL.ne)=>`<text x="${x}" y="${y}" font-size="${s}" ${w?`textLength="${w}" lengthAdjust="spacingAndGlyphs"`:''} fill="${f}" text-anchor="middle" font-family="Overpass,'Arial Narrow',Arial,sans-serif" font-weight="800">${t}</text>`;
const ROM=(f,i='')=>`<rect x="16.5" y="16.5" width="67" height="67" rx="5" transform="rotate(45 50 50)" fill="${f}" stroke="#00000030" stroke-width=".8"/><rect x="19" y="19" width="62" height="62" rx="3.5" transform="rotate(45 50 50)" fill="none" stroke="${COL.ne}" stroke-width="1.8"/>${i}`;
const REC=(x,y,w,h,f,b,i='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${f}" stroke="#00000040" stroke-width=".8"/><rect x="${x+2.2}" y="${y+2.2}" width="${w-4.4}" height="${h-4.4}" rx="3.4" fill="none" stroke="${b}" stroke-width="1.7"/>${i}`;
const BLA=(x,y,w,h,i)=>REC(x,y,w,h,COL.bl,COL.ne,i);
const OCT=(x,y,r,f=COL.ro,b='#fff')=>{const p=k=>Array.from({length:8},(_,i)=>{const a=Math.PI/8+i*Math.PI/4;return(x+k*Math.cos(a)).toFixed(1)+','+(y+k*Math.sin(a)).toFixed(1)}).join(' ');return`<polygon points="${p(r)}" fill="${f}" stroke="#00000030" stroke-width=".8"/><polygon points="${p(r*.94)}" fill="none" stroke="${b}" stroke-width="${r*.045}"/>`};
const TRI=(k=1,x=50,y=50)=>`<g transform="translate(${x} ${y}) scale(${k}) translate(-50 -47)"><path d="M10 10h80c5 0 7 4 5 8L55 88c-2 4-8 4-10 0L5 18c-2-4 0-8 5-8z" fill="${COL.ro}"/><path d="M29 27h42c2 0 3 2 2 4L52 67c-1 2-3 2-4 0L27 31c-1-2 0-4 2-4z" fill="#fff"/></g>`;
/* Flecha recta: punta en (x,y), rotada g grados, largo l */
const FL=(x,y,g=0,l=30,a=6,c=COL.ne)=>`<g transform="translate(${x} ${y}) rotate(${g})" fill="${c}"><path d="M0 0 ${a*1.55} ${a*2}H${-a*1.55}z"/><path d="M${-a/2} ${a*1.8}h${a}V${l}h${-a}z"/></g>`;
const CUR=(d,w=7,c=COL.ne)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const PUN=(x,y,g,a=6,c=COL.ne)=>`<path d="M0 0 ${a*1.6} ${a*2.1}H${-a*1.6}z" transform="translate(${x} ${y}) rotate(${g})" fill="${c}"/>`;
const NO=i=>BLA(6,6,88,88,`${i}<circle cx="50" cy="50" r="35" fill="none" stroke="${COL.ro}" stroke-width="7"/><path d="M25.5 25.5l49 49" stroke="${COL.ro}" stroke-width="7"/>`);
const PEA=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="${COL.ne}" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="-21" r="4.2" fill="${COL.ne}" stroke="none"/><path d="M0-12 2 3" stroke-width="8"/><path d="M1 3 7 12 9 22M0 3-3 12-9 21" stroke-width="4.6"/><path d="M-1-13-8-6-7 1M2-13 8-6 13-3" stroke-width="3.4"/></g>`;
const RUE=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${COL.ne}" stroke-width="2.4"/>`;
const BICI=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${RUE(-15,5,10)}${RUE(15,5,10)}<path d="M-15 5-8-9H9L-1 5zM-1 5-9-12M15 5 8-13h6M-13-13h8" fill="none" stroke="${COL.ne}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></g>`;
const SIL=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="-2" cy="-13" r="2.6" fill="#fff" stroke="none"/><path d="M-2-8v9h9l4 9 3-1M-2-4h7"/><path d="M-5-3a9 9 0 1 0 11 12"/></g>`;
const CARRO=(x,y,k,g=0,c=COL.ne)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${k})"><path d="M-9-12h18l3 9c2 0 3 2 3 4v8h-30v-8c0-2 1-4 3-4z" fill="${c}"/><path d="M-7-9.500h14l2 6h-18z" fill="${COL.am}"/><path d="M-13 8h6v5h-6zM7 8h6v5h-6z" fill="${c}"/></g>`;
const ESC=(y=0)=>`<g transform="translate(0 ${y})">${PEA(60,54,.95)}<g transform="translate(38 58) scale(.78)">${PEA(0,0,1)}<path d="M-8 6 0-12 9 6z" fill="${COL.ne}"/></g><path d="M66 50h8v9h-8z" fill="${COL.ne}"/></g>`;
const PEN=(f,i='')=>`<path d="M50 5 92 38v52c0 3-2 5-5 5H13c-3 0-5-2-5-5V38z" fill="${f}" stroke="#00000030"/><path d="M50 9 89 39.500V89c0 2-1 3-3 3H14c-2 0-3-1-3-3V39.500z" fill="none" stroke="${COL.ne}" stroke-width="1.8"/>${i}`;
const LUZ=(x,y,r,on)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${on}"/>`;

const SEN={
/* Colores */
cafe:REC(8,24,84,52,COL.ca,'#fff',`<path d="M31 62 46 36l8 13 5-7 12 20z" fill="#fff"/>`),
azul:REC(8,24,84,52,COL.az,'#fff',`<path d="M33 34h14v32H33zM47 44h5c3 0 4 2 4 4v10c0 4 6 4 6 0V45l-5-6" fill="#fff" stroke="#fff" stroke-width="3" fill-rule="evenodd"/><path d="M36 38h8v8h-8z" fill="${COL.az}"/>`),
verde:REC(4,26,92,48,COL.ve,'#fff',T('Indianapolis',41,47,12,58,'#fff')+T('82',83,47,12,13,'#fff')+T('Lafayette',34.5,64,12,45,'#fff')+T('19',83,64,12,13,'#fff')),
naranja:ROM(COL.na),amarillo:ROM(COL.am),lima:ROM(COL.li),
blanco:BLA(22,8,56,84),
rojo:REC(8,24,84,52,COL.ro,'#fff'),
/* Formas vacías */
circulo:`<circle cx="50" cy="50" r="45" fill="${COL.am}" stroke="#00000030"/><circle cx="50" cy="50" r="42" fill="none" stroke="${COL.ne}" stroke-width="2.4"/>`,
triangulo:TRI(1,50,47),
banderin:`<path d="M8 17v66c0 3 3 4 5 3l80-33c3-1 3-5 0-6L13 14c-2-1-5 0-5 3z" fill="${COL.am}" stroke="#00000030"/><path d="M12 20v60l73-30z" fill="none" stroke="${COL.ne}" stroke-width="2" stroke-linejoin="round"/>`,
rombo:ROM(COL.am),
rectangulo:BLA(22,8,56,84),
cinco:PEN(COL.li),
ocho:OCT(50,50,49),
/* Reglamento */
alto:OCT(50,50,49)+T('STOP',50,61.500,31,70,'#fff'),
todos:OCT(50,40,40)+T('STOP',50,49.500,25,57,'#fff')+REC(24,82,52,17,COL.ro,'#fff',T('ALL WAY',50,94.300,11,40,'#fff')),
ceda:TRI(1,50,47)+T('YIELD',50,36.500,9.500,29,COL.ro),
noentre:REC(4,4,92,92,'#fff','#fff')+`<circle cx="50" cy="50" r="43" fill="${COL.ro}"/><path d="M15 43h70v14H15z" fill="#fff"/>`+T('DO NOT',50,34,14,50,'#fff')+T('ENTER',50,76,14,44,'#fff'),
contrario:REC(3,22,94,56,COL.ro,'#fff',T('WRONG',50,48,20,68,'#fff')+T('WAY',50,69,20,44,'#fff')),
unavia:`<rect x="2" y="32" width="96" height="36" rx="4" fill="${COL.ne}"/><path d="M8 40.500h65v-6L93 50 73 65.500v-6H8z" fill="#fff"/>`+T('ONE WAY',43,55,14,56),
noizq:NO(CUR('M63 74V45c0-4-2-6-6-6H44',9)+PUN(29,39,-90,7.500)),
noder:NO(CUR('M37 74V45c0-4 2-6 6-6h13',9)+PUN(71,39,90,7.500)),
nou:NO(CUR('M65 73V43c0-17-27-17-27 0v13',8.500)+PUN(38,72,180,7.500)),
norojo:BLA(15,5,70,90,T('NO',50,31,21,26)+T('TURN',50,56,21,46)+T('ON RED',50,81,21,54)),
derecha:BLA(18,4,64,92,`<path d="M27 14h24c0 18-4 27-12 32-8-5-12-14-12-32z" fill="${COL.ne}"/>`+CUR('M46 88V76c0-20 18-18 18-38V32',9)+PUN(64,12,0,8.500)),
nopase:BLA(18,4,64,92,T('DO',50,33,24,30)+T('NOT',50,60,24,42)+T('PASS',50,86,24,50)),
centro:BLA(18,4,64,92,T('CENTER',50,18,11,40)+T('LANE',50,29,11,28)+`<path d="M24 33h52" stroke="${COL.ne}" stroke-width="1.5"/>`+CUR('M38 38c0 12 4 15 16 15h2',7)+PUN(69,53,90,5.500)+CUR('M62 78c0-12-4-15-16-15h-2',7)+PUN(31,63,-90,5.500)+T('ONLY',50,90,10.500,28)),
velocidad:BLA(18,3,64,94,T('SPEED',50,22,16,46)+T('LIMIT',50,39,16,40)+T('55',50,82,46,48)),
izqverde:BLA(18,3,64,94,T('LEFT TURN',50,17,11,50)+T('YIELD',50,36,18,46)+T('ON GREEN',50,50,11,50)+`<circle cx="50" cy="72" r="16" fill="#009a5b"/>`),
girizq:BLA(5,12,90,76,T('LEFT LANE',50,34,17,72)+T('MUST',50,57,20,48)+T('TURN LEFT',50,79,17,72)),
lentos:BLA(18,3,64,94,T('SLOWER',50,23,17,52)+T('TRAFFIC',50,44,17,54)+T('KEEP',50,65,17,36)+T('RIGHT',50,86,17,42)),
/* Advertencia */
curva:ROM(COL.am,CUR('M37 73V63c0-15 6-20 20-26',10)+PUN(74,31,69,8.500)),
giro:ROM(COL.am,CUR('M65 74V46c0-5-2-7-7-7H42',10)+PUN(23,39,-90,8.500)),
sinuoso:ROM(COL.am,CUR('M50 82c0-8 9-8 9-16S40 57 40 48s12-8 12-18',8)+PUN(52,13,2,8.500)),
cruce:ROM(COL.am,`<path d="M44 20h12v60H44z"/><path d="M20 44h60v12H20z"/>`),
lateral:ROM(COL.am,`<path d="M38 20h12v60H38z"/><path d="M48 44h28v12H48z"/>`),
te:ROM(COL.am,`<path d="M24 32h52v12H24z"/><path d="M44 40h12v38H44z"/>`),
incorpora:ROM(COL.am,FL(50,18,0,62,9)+CUR('M69 71C62 60 52 60 50 50',8)),
carrilmas:ROM(COL.am,FL(36,27,0,48,8)+CUR('M80 62C70 56 67 52 65 43',8)+PUN(61,29,-18,7.500)+`<path d="M50 14v9M50 28v9M50 42v9" stroke="${COL.ne}" stroke-width="3"/>`+CUR('M50 51v33M50 53c0 14 6 18 14 23',2.800)),
termina:ROM(COL.am,`<path d="M34 23h8v54h-8z"/>`+CUR('M56 23v21l10 14v19',8)),
dividida:ROM(COL.am,`<path d="M42 20h16c0 11-2 17-8 22-6-5-8-11-8-22z"/>`+CUR('M29 34c0 16 10 14 10 32',8)+PUN(39,81,180,7.500)+CUR('M61 79c0-18 10-16 10-32',8)+PUN(71,31,0,7.500)),
dosvias:ROM(COL.am,FL(38,76,180,52,9)+FL(62,24,0,52,9)),
semaforo:ROM(COL.am,`<rect x="37" y="17" width="26" height="66" rx="2"/>`+LUZ(50,29,8.500,'#d22c33')+LUZ(50,50,8.500,'#fdd000')+LUZ(50,71,8.500,'#0a8f52')),
altoade:ROM(COL.am,FL(50,11,0,24,9)+OCT(50,60,21)),
cedaade:ROM(COL.am,FL(50,10,0,23,8.500)+TRI(.56,50,60)),
resbala:ROM(COL.am,CARRO(50,35,1.050)+`<path d="M40 50c-20 4 12 14-6 22-4 2-6 4-6 6M60 50c-20 4 12 14-6 22-4 2-6 4-6 6" transform="translate(3 0)" fill="none" stroke="${COL.ne}" stroke-width="3.6" stroke-linecap="round"/>`),
bajada:ROM(COL.am,`<path d="M20 67h56V38z"/><g transform="translate(47 43) rotate(-27)"><path d="M-7-17h28v18H-7zM-20-9h11V1h-11z"/><path d="M-18-7h5v4h-5z" fill="${COL.am}"/><circle cx="-14" cy="3" r="4" stroke="${COL.am}" stroke-width="1.4"/><circle cx="4" cy="3" r="4" stroke="${COL.am}" stroke-width="1.4"/><circle cx="14" cy="3" r="4" stroke="${COL.am}" stroke-width="1.4"/></g>`),
puente:ROM(COL.am,CUR('M30 24v10l12 9v14l-12 9v10M70 24v10L58 43v14l12 9v10',5)+`<path d="M50 25v11M50 45v11M50 65v11" stroke="${COL.ne}" stroke-width="3"/>`),
altura:ROM(COL.am,FL(50,11,0,24,9)+T("13'-6\"",50,57,20,54)+FL(50,89,180,24,9)),
venado:ROM(COL.am,`<g transform="translate(-1 1)"><path d="M29 41c8-3 17-2 25 3 4 2 7-2 9-7l2-6 4-2 7 4c2 1 1 3-1 3l-5 1c-2 7-4 13-7 17l9 6 1 7-3 1-2-6-12-5c-7 1-13-1-17-3l-6 9 2 10-3 1-4-12 5-10c-3-3-5-6-5-9z" stroke="${COL.ne}" stroke-linejoin="round"/><path d="M66 31c-4-3-6-8-4-13M63 25l-5-3M68 30c0-5 3-9 7-10M70 25l1-6" fill="none" stroke="${COL.ne}" stroke-width="2" stroke-linecap="round"/></g>`),
peaton:ROM(COL.am,PEA(49,51,1.320)),
bici:ROM(COL.am,BICI(50,53,1.120)),
carreta:ROM(COL.am,`<path d="M52 36h26v20H52z"/><path d="M56 40h7v8h-7zM66 40h8v8h-8z" fill="${COL.am}"/>${RUE(58,61,6)}${RUE(73,61,6)}<path d="M58 55v12M52 61h12M73 55v12M67 61h12" stroke="${COL.ne}"/><path d="M22 44l5-7 4-1 1 6 5 5h11l3 5-1 5-2 9h-3l1-9-9-1-2 10h-3l1-10-4-9-5 2z" stroke="${COL.ne}" stroke-linejoin="round"/><path d="M36 50h18" stroke="${COL.ne}" stroke-width="1.6"/>`),
hielo:ROM(COL.am,T('WATCH',50,34,10,28)+T('FOR',26,56,10,16)+T('ICE',50,58,21,26)+T('ON',73,56,10,12)+T('BRIDGES',50,73,10,38)),
/* Escuela, tren y obras */
escuela:PEN(COL.li,ESC(4)),
paradabus:ROM(COL.li,FL(50,9,0,22,8.500)+`<rect x="33" y="38" width="29" height="31" rx="4"/><path d="M36 45h23v9H36z" fill="${COL.li}"/><path d="M35 69h7v5h-7zM53 69h7v5h-7z"/><circle cx="39" cy="61" r="2.500" fill="${COL.li}"/><circle cx="56" cy="61" r="2.500" fill="${COL.li}"/><path d="M33 57h-5" stroke="${COL.ne}" stroke-width="2"/>${OCT(24,57,5.500)}<circle cx="38" cy="41" r="2.600" fill="${COL.ro}"/><circle cx="57" cy="41" r="2.600" fill="${COL.ro}"/>${PEA(70,59,.36)}${PEA(78,59,.36)}`),
tren:`<circle cx="50" cy="50" r="47" fill="${COL.am}" stroke="#00000030"/><circle cx="50" cy="50" r="44" fill="none" stroke="${COL.ne}" stroke-width="2.200"/><path d="M19 19l62 62M81 19 19 81" stroke="${COL.ne}" stroke-width="10"/>${T('R',21,59,25)}${T('R',79,59,25)}`,
cruztren:`<path d="M47 8h6v90h-6z" fill="#a9b0b3"/><g stroke="#33383a" stroke-width=".9"><g transform="rotate(45 50 32)"><rect x="8" y="25" width="84" height="14" fill="#fff"/></g><g transform="rotate(-45 50 32)"><rect x="8" y="25" width="84" height="14" fill="#fff"/></g></g><g transform="rotate(45 50 32)">${T('RAIL',25,36,11,24)}${T('ROAD',75,36,11,26)}</g><g transform="rotate(-45 50 32)">${T('CROSSING',50,36,11,66)}</g><path d="M28 73h44" stroke="#777" stroke-width="3"/><circle cx="26" cy="73" r="12" fill="${COL.ne}"/><circle cx="74" cy="73" r="12" fill="${COL.ne}"/><circle cx="26" cy="73" r="6" fill="#e33b32"/><circle cx="74" cy="73" r="6" fill="#7e1f1c"/>`,
bandera:ROM(COL.na,`<circle cx="52" cy="25" r="6"/><path d="M43 33h18l1 25H43z"/><path d="M45 56h7v23h-7zM54 56h7v23h-7z"/><path d="M44 36 24 41M60 36l17 4V30" fill="none" stroke="${COL.ne}" stroke-width="5" stroke-linejoin="round"/><path d="M17 38h13v14H17z"/>`),
obrero:ROM(COL.na,`<circle cx="45" cy="25" r="6"/><path d="M38 33l10-1 7 14-8 12H36z"/><path d="M38 55l-4 24M46 55l5 24" stroke="${COL.ne}" stroke-width="6"/><path d="M47 36l9 14 10 1" fill="none" stroke="${COL.ne}" stroke-width="4.500" stroke-linejoin="round"/><path d="M50 45 70 68" stroke="${COL.ne}" stroke-width="2.800"/><path d="M55 76c4-9 10-13 16-13s9 6 12 13z"/>`),
obras:ROM(COL.na,T('ROAD',50,39,16,36)+T('WORK',50,56,16,40)+T('AHEAD',50,73,16,42)),
desvio:`<rect x="2" y="30" width="96" height="40" rx="4" fill="${COL.ne}"/><path d="M7 40h65v-7L94 50 72 67v-7H7z" fill="${COL.na}"/>`+T('DETOUR',41,56,17,58),
cerrado:ROM(COL.na,T('RIGHT',50,37,15,34)+T('LANE',50,55,15,32)+T('CLOSED',50,73,15,44)),
lento:`<path d="M50 6 98 90H2z" fill="#c8202f"/><path d="M50 24 83 82H17z" fill="#ff8a1f"/>`,
tablero:`<rect x="3" y="24" width="94" height="50" rx="4" fill="#1b1b1b"/>${[[20,49],[30,49],[40,49],[50,49],[60,49],[70,49],[80,49],[71,40],[71,58],[62,32],[62,66]].map(p=>LUZ(p[0],p[1],3.600,'#ffb52e')).join('')}<path d="M22 74v20M78 74v20" stroke="#8b8f91" stroke-width="4"/>`,
hospital:REC(8,8,84,84,COL.az,'#fff',`<path d="M27 22h14v21h18V22h14v56H59V56H41v22H27z" fill="#fff"/>`),
interestatal:`<path d="M50 94C24 84 4 66 6 36c0-9 3-17 8-25 12 5 24 4 36-3 12 7 24 8 36 3 5 8 8 16 8 25 2 30-18 48-44 58z" fill="${COL.az}" stroke="#fff" stroke-width="3"/><path d="M14 13c12 4 24 3 36-3 12 6 24 7 36 3 2 4 4 9 5 14H9c1-5 3-10 5-14z" fill="${COL.ro}"/><path d="M8 29h84" stroke="#fff" stroke-width="2.500"/>`+T('INTERSTATE',50,24.500,10,60,'#fff')+T('70',50,71,44,50,'#fff'),
reservado:REC(20,3,60,94,'#fff',COL.ve,T('RESERVED',50,19,12,46,COL.ve)+T('PARKING',50,33,12,44,COL.ve)+`<rect x="32" y="39" width="36" height="36" rx="2" fill="${COL.az}"/>`+SIL(49,58,1.050)+`<path d="M34 85h32" stroke="${COL.ve}" stroke-width="3"/>`+PUN(27,85,-90,3.200,COL.ve)+PUN(73,85,90,3.200,COL.ve))
};

/* ---------- Escenas para las reglas (lienzo de 300 × 170) ---------- */
const PAS='#7fb86a',ASF='#4b5458';
/* Carro visto desde arriba, mirando hacia arriba */
const AUT=(x,y,g,c,n='')=>`<g transform="translate(${x} ${y}) rotate(${g})"><rect x="-10" y="-19" width="20" height="38" rx="6" fill="#0003" transform="translate(2 2)"/><rect x="-12" y="-13" width="3" height="8" rx="1" fill="#111"/><rect x="9" y="-13" width="3" height="8" rx="1" fill="#111"/><rect x="-12" y="7" width="3" height="8" rx="1" fill="#111"/><rect x="9" y="7" width="3" height="8" rx="1" fill="#111"/><rect x="-10" y="-19" width="20" height="38" rx="6" fill="${c}"/><path d="M-7.500-8c4-3 11-3 15 0l-1.500 5h-12zM-6 11h12l1.500 4c-4 2-11 2-15 0z" fill="#d8f0f6"/><path d="M-8-17.500h4M4-17.500h4" stroke="#fff6b8" stroke-width="2"/>${n?`<text transform="rotate(${-g})" y="5" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" stroke="#0009" stroke-width="2.500" paint-order="stroke" font-family="Overpass,Arial">${n}</text>`:''}</g>`;
const ROJ='#d2362f',AZU='#2467b8';
const CAM='<path d="M0 0h300v170H0z" fill="'+PAS+'"/>';
const via=(i)=>CAM+`<path d="M0 45h300v80H0z" fill="${ASF}"/><path d="M0 48h300M0 122h300" stroke="#fff" stroke-width="2.500"/>`+i;
const ORI=(x,y,c,t)=>T(t,x,y,13,0,c);
/* Carro visto desde atrás: el brazo sale por la ventana del chofer, a la izquierda */
const MANO=i=>`<path d="M0 0h300v170H0z" fill="#bfe3ec"/><path d="M0 128h300v42H0z" fill="${ASF}"/><path d="M118 132h18v20h-18zM214 132h18v20h-18z" fill="#1d2224"/><path d="M128 78l12-34c2-5 5-7 10-7h50c5 0 8 2 10 7l12 34z" fill="#a92922"/><path d="M137 76l10-28c1-3 3-4 6-4h44c3 0 5 1 6 4l10 28z" fill="#d8f0f6"/><circle cx="156" cy="62" r="8" fill="#5b3a26"/><path d="M144 76c2-9 22-9 24 0z" fill="#ffc629"/><path d="M122 76h106c6 0 10 4 10 10v46c0 4-2 6-6 6H118c-4 0-6-2-6-6V86c0-6 4-10 10-10z" fill="${ROJ}"/><path d="M117 92h20v12h-20zM213 92h20v12h-20z" fill="#ffb3a8"/><path d="M155 104h40v16h-40z" fill="#fff"/>${T('INDIANA',175,115,9,0,'#17313b')}<path d="M112 124h126v7H112z" fill="#8f211b"/>${i}`;
const BRA=d=>`<path d="${d}" fill="none" stroke="#e0a800" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
const PEND=(sube,acera,g)=>`<path d="M0 0h300v170H0z" fill="${PAS}"/><path d="M0 20h210v150H0z" fill="${ASF}"/><path d="M60 20v150" stroke="#ffd23c" stroke-width="3" stroke-dasharray="16 12"/>${acera?'<path d="M210 20h12v150h-12z" fill="#d9dcdc"/><path d="M222 20h34v150h-34z" fill="#b9bfc0"/>':''}<g transform="translate(168 98) scale(1.900)"><rect x="-10" y="-19" width="20" height="38" rx="6" fill="#0003" transform="translate(2 2)"/><rect x="-12" y="7" width="3" height="8" rx="1" fill="#111"/><rect x="9" y="7" width="3" height="8" rx="1" fill="#111"/><g fill="#111"><rect x="-2" y="-5" width="4" height="10" rx="1.200" transform="translate(-10.500 -10) rotate(${g})"/><rect x="-2" y="-5" width="4" height="10" rx="1.200" transform="translate(10.500 -10) rotate(${g})"/></g><rect x="-9" y="-19" width="18" height="38" rx="6" fill="${ROJ}"/><path d="M-7-8c4-3 10-3 14 0l-1.500 5h-11zM-6 11h12l1 4c-4 2-10 2-14 0z" fill="#d8f0f6"/></g><path d="M0 0h300v24H0z" fill="#17313b"/>${T(sube?'SUBIDA':'BAJADA',34,17,13,0,'#ffc629')}${T(sube?'El frente mira cuesta arriba':'El frente mira cuesta abajo',178,17,12.500,0,'#fff')}`;
const CASA=(x,y)=>`<path d="M${x} ${y}h34v24h-34z" fill="#fff3dc"/><path d="M${x-4} ${y}l21-16 21 16z" fill="#a83c32"/>`;
const BUS=(x,y,g)=>`<g transform="translate(${x} ${y}) rotate(${g})"><rect x="-14" y="-38" width="28" height="76" rx="5" fill="#f7b500"/><path d="M-10-30h20v9h-20z" fill="#d8f0f6"/><path d="M-10-14h20M-10 0h20M-10 14h20M-10 27h20" stroke="#a87800" stroke-width="2"/><circle cx="-10" cy="-35" r="3" fill="#ff3b30"/><circle cx="10" cy="-35" r="3" fill="#ff3b30"/><circle cx="-10" cy="35" r="3" fill="#ff3b30"/><circle cx="10" cy="35" r="3" fill="#ff3b30"/></g>`;
const ESCENA={
amarilladis:via(`<path d="M0 85h300" stroke="#ffd23c" stroke-width="5" stroke-dasharray="26 18"/>`+AUT(70,105,90,ROJ)+AUT(230,65,-90,AZU)),
amarillacon:via(`<path d="M0 81h300M0 89h300" stroke="#ffd23c" stroke-width="3.500"/>`+AUT(70,107,90,ROJ)+AUT(230,63,-90,AZU)),
amarillamix:via(`<path d="M0 81h300" stroke="#ffd23c" stroke-width="3.500" stroke-dasharray="26 18"/><path d="M0 89h300" stroke="#ffd23c" stroke-width="3.500"/>`+AUT(70,107,90,ROJ,'Tú')+AUT(230,63,-90,AZU)),
blancadis:via(`<path d="M0 85h300" stroke="#fff" stroke-width="4.500" stroke-dasharray="26 18"/>`+AUT(70,105,90,ROJ)+AUT(190,65,90,AZU)),
central:CAM+`<path d="M0 18h300v134H0z" fill="${ASF}"/><path d="M0 21h300M0 149h300" stroke="#fff" stroke-width="2.500"/><path d="M0 62h300M0 108h300" stroke="#ffd23c" stroke-width="3"/><path d="M0 68h300M0 102h300" stroke="#ffd23c" stroke-width="3" stroke-dasharray="20 14"/>`+CUR('M88 92h22c8 0 11-3 11-9',5,'#fff')+PUN(121,73,0,5,'#fff')+CUR('M214 78h-22c-8 0-11 3-11 9',5,'#fff')+PUN(181,97,180,5,'#fff')+AUT(48,130,90,ROJ)+AUT(255,41,-90,AZU),
cuatro:CAM+`<path d="M112 0h76v170h-76zM0 47h300v76H0z" fill="${ASF}"/><path d="M150 0v42M150 128v42M0 85h106M194 85h106" stroke="#ffd23c" stroke-width="3"/><path d="M152 127h34M106 87v34M194 49v34M114 43h34" stroke="#fff" stroke-width="4"/>`+AUT(169,150,0,ROJ,'A')+AUT(83,104,90,AZU,'B')+`<g transform="translate(192 128) scale(.24)">${OCT(50,50,49)}${T('STOP',50,61,31,70,'#fff')}</g><g transform="translate(84 126) scale(.24)">${OCT(50,50,49)}${T('STOP',50,61,31,70,'#fff')}</g>`,
rotonda:CAM+`<path d="M130 0h40v170h-40zM0 65h300v40H0z" fill="${ASF}"/><circle cx="150" cy="85" r="66" fill="${ASF}"/><circle cx="150" cy="85" r="30" fill="${PAS}" stroke="#e8e8e0" stroke-width="4"/><circle cx="150" cy="85" r="12" fill="#4d9145"/><path d="M193 104a47 47 0 0 0 4-28" fill="none" stroke="#fff" stroke-width="4"/>${PUN(193,66,-22,5,'#fff')}<path d="M107 66a47 47 0 0 0-4 28" fill="none" stroke="#fff" stroke-width="4"/>${PUN(107,104,158,5,'#fff')}<path d="M151 150h18" stroke="#fff" stroke-width="4" stroke-dasharray="4 3"/>`+AUT(152,38,-80,AZU,'B')+AUT(160,150,0,ROJ,'A'),
busdos:via(`<path d="M0 85h300" stroke="#ffd23c" stroke-width="4" stroke-dasharray="22 16"/>`+BUS(165,104,90)+`<g transform="translate(150 68) scale(.24)">${OCT(50,50,49)}${T('STOP',50,61,31,70,'#fff')}</g>`+AUT(65,104,90,ROJ,'A')+AUT(262,64,-90,AZU,'B')),
busdiv:CAM+`<path d="M0 12h300v52H0zM0 104h300v52H0z" fill="${ASF}"/><path d="M0 38h300M0 130h300" stroke="#fff" stroke-width="2.500" stroke-dasharray="20 14"/><path d="M0 62h300M0 106h300" stroke="#ffd23c" stroke-width="3"/><path d="M20 84h260" stroke="#4d9145" stroke-width="16" stroke-linecap="round" stroke-dasharray="1 34"/>`+BUS(170,141,90)+AUT(70,141,90,ROJ,'A')+AUT(225,25,-90,AZU,'B'),
subecon:PEND(1,1,-32),bajacon:PEND(0,1,32),sinacera:PEND(1,0,32),
izq:MANO(BRA('M134 68H62')),der:MANO(BRA('M134 68H86V22')),para:MANO(BRA('M134 68H86v46')),
puntos:CAM+`<path d="M0 12h300v146H0z" fill="${ASF}"/><path d="M0 60h300M0 110h300" stroke="#fff" stroke-width="2.500" stroke-dasharray="20 14"/><path d="M0 62h70l22 10v26L70 108H0zM242 66l46-2v42l-46-2zM112 62h112L200 20h-62zM112 108h112l30 42h-90z" fill="#ff5a4d" opacity=".62"/><rect x="92" y="69" width="112" height="32" rx="3" fill="#eef2f3"/><rect x="209" y="70" width="28" height="30" rx="5" fill="${AZU}"/><path d="M225 74h7v22h-7z" fill="#d8f0f6"/>`+AUT(40,85,90,ROJ),
trenes:CAM+`<path d="M112 0h76v170h-76z" fill="${ASF}"/><path d="M150 0v28M150 142v28" stroke="#ffd23c" stroke-width="3"/>${[58,104].map(y=>`<path d="M0 ${y}h300M0 ${y+13}h300" stroke="#c9ced0" stroke-width="3"/><path d="M4 ${y+6.500}h296" stroke="#7a5636" stroke-width="22" stroke-dasharray="5 11" opacity=".75"/>`).join('')}<g><rect x="196" y="51" width="100" height="27" rx="3" fill="#3f6b8f"/><path d="M204 58h22v13h-22zM234 58h22v13h-22zM264 58h22v13h-22z" fill="#2b4d69"/></g><g><rect x="4" y="97" width="86" height="27" rx="4" fill="#d28b1c"/><path d="M80 103h7v15h-7z" fill="#d8f0f6"/></g>`+AUT(169,152,0,ROJ),
bicipasa:via(`<path d="M0 85h300" stroke="#ffd23c" stroke-width="4" stroke-dasharray="22 16"/>`+AUT(150,78,90,ROJ)+`<g transform="translate(150 113)"><path d="M-14 0h28" stroke="#111" stroke-width="3"/><circle cx="0" cy="0" r="5.500" fill="#ffc629"/><path d="M4-6v12" stroke="#111" stroke-width="2.500"/></g><path d="M178 90v20" stroke="#fff" stroke-width="2.500"/><path d="M173 90h10M173 110h10" stroke="#fff" stroke-width="2.500"/>`+T('?',194,106,17,0,'#ffd23c'))
};
