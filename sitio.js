{
const nada={},$=i=>document.getElementById(i)||(nada[i]??=document.createElement(i==='puntos'?'canvas':'input')), WA='https://wa.me/18099338888?text=';
const correo=(a,t)=>`mailto:icgcreatividadtaller@gmail.com?subject=${encodeURIComponent(a)}&body=${encodeURIComponent(t)}`;
/* Líneas que el cliente completa en el chat */
const completar=(e='')=>`\n\nEmpresa: ${e}\nMedidas: \nCantidad: \nLo necesito para: `;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

/* ---------- Portada: el logo se arma con puntos de luz ----------
   Cada carácter es un punto del logo: 0 blanco, 1 amarillo, 2 morado, 3 rojo, 4 aqua, "." vacío. */
const LOGO=`...........422222222222..............02222222220...................04222240
..........222222222222222.........02222222222222222............0222222222222220
.........22222222222222222......022222222222222222222........42222222222222222220
........422222222222222222.....222222222222222222222224....022222222222222222222220
........2222222222222222224..022222222211111113222222222..22222222222222222222222222
........2222200000220422222.222222221111111111111122222222222222222200000022222222222
........222220000022002222222222221111112222221111112222222222222000000000000222222222
........2222200200220022222222222111122222222222211112222222224000022222222000022222222
........22222002002200222222222111122211111111112221112222222000222222222222240002222224
........22222002002200222222221112221111111111111122311222220002220000000004222000222222
........22222002002200222222221122111122222222221112222222200222000042222000002220022222
........22222002002200222222211221112222111111222211222222002220002222222222000222222222
........22222002002200222222112211122311111111112211122220022400222200000022220022222224
........2222200200220022222111211122111112222311111122220042400222000000000022002222222
........222220020022002222211221122111222222222211122222002200220000222222000000222222
........222220020022002222111211221112222222222221222220022002200022222222220002222220
........22222002002200222211221122112222222222222222222002202240022222222222242222222
........222220020022002222112112211222222222222222222220420022002222222222222222222222
........2222200200220022221121122112222222222222222222002200200222222222222222222222222
........22222002002200222212211221122222222222222222220022022002222222222222222222222222
........22222002002200222112211211222222222222222222220020022002222222222222222222222222
........22222002002200222112213211222222222222222222220020022042222222200000000000022222
........22222002002200222112213211222222222222222222220020022042222222200000000000022222
........22222002002200222112211211222222222222222222220020022002222222222222222220022222
........22222002002200222212211221122222222222222222220024022002222222244444444220022222
........22222002002200222211211221122222222222222222220022022002222222000000000020022222
........22222002002200222211221221112222222222222222224022002200222222002222220020022222
........22222002002200222211221122112222222222222222222002002200222222004222220020022222
........22222002002200222221121112211122222222222112222002200220022222000000220020022222
........22222002002200222221122112211112222222211111222204200222004222222200220020022222
........22222002002200222222112211222111111111111211322200220022200002222000220020022222
........22222002002200222222111221122211111111122221122220022002220000000000220020022222
........22222002002200222222211222111222221322222223112220002200422224004222200020022222
........22222002002200222222221112211112222222211122113222004220004222222220000220022222
........22222002002200222222222111221111111111111222111222200022200000000000022200022222
........22222002002200222222222211122221111111322231112222220002222000000042222000222222
........22222002222200222222222221111122222222221111122222222400022222222222200002222222
........22222002222000222222222222211111113311111112222222222220000002222000000222222222
........2222200000000022222.22222222211111111111122222222222222224000000000022222222224
........2222224444444222222..222222222222233222222222222222222222222222222222222222220
........2222222222222222220...42222222222222222222222220..22222222222222222222222222
........022222222222222222......2222222222222222222222.....022222222222222222222222
.........22222222222222220......22222222222222222222.........02222222222222222222
..........222222222222220......222111111111111111222...........0222222222222220
...........022222222222........222111111111111111122...............02222224
...............................022233332222222222222
...............................022222222222222222222
...............................222333333333333333222
...............................222333333333333333322
...............................022233333333333333222
................................22222222222222222220
.................................422224444444422220
...................................22244444444222
...................................22222222222220
....................................222222222224
.....................................4222222220






..............................................................11

.....1.......1...11111.....11111....1111111...1111....1.....1111.....1......1........111
.1..111.....11...1111111..1111111...111111...11..11...1....11..111...11.....1.......11.11
.1..111.....11...1.....1..1.....11..1........1.....1..1...1......1...111....1.......1...1
.1..111....1.1...1.....11.1.....11..1........1........1..11......11..1.11...1.......1..1
.1..1111...1.1...1.....1..11...11...111111...1111.....1..11.......1..1..1...1........11...11
.1..11.1..11.1...111111...1111111...1...........111...1..11.......1..1...1..1.......1111..1
.1..11.11.1..1...1........1.....1...1..............1..1..11......11..1...11.1......1...111
.1..11..1.1..1...1........1.....11..1.......11.....1..1...1......1...1....111......1....11
.1..11..11...1...1........1.....11..1........11...11..1....11...11...1.....11......11..1111
.1..1....1...1...1........1.....1...1111111...11111...1.....1111.....1......1.......111...11








....11
..111111...1111111...1111111.....111..111111111.11..11.....11.111..1111111.....1111....1111111
.111..111..11...111..11.........1111.....111....11..11....111.111..11..1111....1111....111..111
111....11..11....11..11.........11.11.....11....11..111...11..111..11....11...111111...11....111
11.........11...111..1111111...11..11.....11....11...11...11..111..11....111..11..11...11.....11
11.........1111111...1111111...11..111....11....11...111.11...111..11....111..11..11...11.....11
11.........11...111..11.......11111111....11....11....11.11...111..11....11..11111111..11.....11
111....11..11...111..11.......111111111...11....11....11111...111..11....11..11111111..11....111
.11111111..11...111..1111111..11.....11...11....11.....111....111..1111111..111....111.11111111
..11111....11....11..1111111.11......11...11....11.....111....11...111111...11......11.111111`.split('\n');
/* Si el equipo pide menos movimiento, el sitio lo respeta y ofrece un botón para activarlo */
let guardado=null;try{guardado=localStorage.getItem('icg-anima')}catch{}
let quieto=matchMedia('(prefers-reduced-motion:reduce)').matches&&guardado!=='1';
const alAnimar=[],conAnim=f=>quieto?alAnimar.push(f):f();
if(quieto)$('anima').hidden=false;else document.documentElement.classList.add('anima');
$('anima').addEventListener('click',()=>{quieto=false;$('anima').hidden=true;document.documentElement.classList.add('anima');try{localStorage.setItem('icg-anima','1')}catch{}alAnimar.forEach(f=>f())});
{
 const lg=document.querySelector('.lg')||document.createElement('div'),cv=$('puntos'),cx=cv.getContext('2d'),COL=['#ffffff','#fdbd12','#6a43b5','#ff2f68','#1fd0e6'],CN=96,FN=92;
 const P=[];LOGO.forEach((f,y)=>[...f].forEach((c,x)=>{if(c!=='.')P.push({c:+c,hx:(x+.5)/CN,hy:(y+.5)/FN,x:0,y:0,vx:0,vy:0,f:Math.random()*6.3})}));
 P.sort((a,b)=>a.c-b.c);
 let raf=0,hasta=0,ant=0,hechos=0,vigia=0;
 /* El logo real solo se oculta mientras los puntos se están dibujando de verdad; si algo falla, vuelve solo */
 const fin=()=>{cancelAnimationFrame(raf);clearTimeout(vigia);raf=hechos=ant=0;lg.classList.remove('pts');document.documentElement.classList.remove('entra')};
 const pinta=t=>{try{
  const pasos=ant?Math.min(4,Math.max(1,Math.round((t-ant)/16.7))):1;if(ant&&t-ant<14){raf=requestAnimationFrame(pinta);return}ant=t;
  const W=cv.clientWidth,H=cv.clientHeight,d=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(W*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
  cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,W,H);
  const lw=W/1.24,lh=H/1.24,ox=lw*.12,oy=lh*.12,r=lw/CN*.42;let c=-1;
  for(const p of P){for(let n=0;n<pasos;n++){
   p.vx+=(p.hx-p.x)*.045;p.vy+=(p.hy-p.y)*.045;
   p.vx*=.8;p.vy*=.8;p.x+=p.vx;p.y+=p.vy}
   if(p.c!==c){if(c>=0)cx.fill();c=p.c;cx.fillStyle=COL[c];cx.beginPath()}
   const s=r*(.92+.28*Math.sin(t*.004+p.f)),X=ox+p.x*lw,Y=oy+p.y*lh;cx.moveTo(X+s,Y);cx.arc(X,Y,s,0,6.3)}
  cx.fill();
  if(++hechos===2){lg.classList.add('pts');document.documentElement.classList.remove('entra')}clearTimeout(vigia);vigia=setTimeout(fin,900);
  if(performance.now()<hasta)raf=requestAnimationFrame(pinta);else fin()}catch{fin()}};
 const anda=ms=>{hasta=Math.max(hasta,performance.now()+ms);if(cx&&!raf)raf=requestAnimationFrame(pinta)};
 /* Los puntos salen de la trama de la esquina y viajan hasta su lugar */
 const lanza=()=>{for(const p of P){p.x=.6+Math.random()*1.1;p.y=-.5+Math.random()*1.1;p.vx=p.vy=0}anda(3000)};
 conAnim(()=>{
 /* Una sola vez, al entrar. Después el logo queda fijo: no responde al mouse ni al dedo */
 new IntersectionObserver((L,o)=>{if(L[L.length-1].intersectionRatio>.35){o.disconnect();lanza()}},{threshold:[0,.35,.6]}).observe(lg)});
 if(!quieto){
 /* Al bajar, los bloques suben a su lugar. El contenido siempre está visible. */
 const ve=new IntersectionObserver(L=>{for(const e of L)if(e.isIntersecting){ve.unobserve(e.target);e.target.classList.add('sube-b');e.target.classList.remove('sube-a')}},{rootMargin:'0px 0px -6% 0px'});
 document.querySelectorAll('.sc h2,#obras .obra,.route .stop,.marcas li,.sec-grid .sec,.cl25 .g25').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.style.setProperty('--n',[...e.parentElement.children].indexOf(e)%6);e.classList.add('sube-a');ve.observe(e)}});}
}

/* ---------- Trabajos: [foto, categoría, título, datos, descripción] ---------- */
const OBRAS=[
  ["letreros-1", "letreros", "Fondo / Backpanel para eventos y prensa", [["Trabajo", "Impresión e instalación"], ["Material", "Lona impresa full color tensada sobre marco metálico"]], "Lona impresa full color tensada sobre marco metálico para un acabado liso y uniforme."],
  ["letreros-2", "letreros", "Letras corpóreas en fachada", [["Trabajo", "Fabricación e instalación"], ["Técnica", "Letras en acrílico con iluminación LED"]], "Logotipo y nombre en letras de acrílico con iluminación LED, en los colores de la marca, visibles de día y de noche desde la calle."],
  ["letreros-3", "letreros", "Logotipo en relieve para recepción", [["Trabajo", "Fabricación e instalación"], ["Técnica", "Paneles de color con letras corpóreas"]], "Paneles de color con letras en relieve y el nombre de la firma en letras troqueladas, instalados sobre la pared de la recepción."],
  ["impresion-1", "impresion", "Banderolas roll-up", [["Trabajo", "Diseño e impresión"], ["Material", "Lona impresa y base retráctil"]], "Banderolas portátiles impresas a todo color, con base retráctil de aluminio. Se arman en segundos para recepciones, ferias y puntos de venta."],
  ["impresion-2", "impresion", "Brochure tríptico promocional", [["Trabajo", "Diseño e impresión"], ["Técnica", "Full color, tríptico plegado"]], "Brochure de presentación con fotografía de producto, la historia de la empresa y sus líneas de productos, en los colores de la marca."],
  ["impresion-3", "impresion", "Banners y figuras troqueladas para campaña", [["Trabajo", "Diseño, impresión y corte"], ["Material", "Lona impresa y figuras troqueladas en PVC"]], "Material completo para una campaña: banners en lona impresa y figuras troqueladas en PVC a la forma del diseño, con la misma imagen en cada pieza."],
  ["rotulacion-1", "rotulacion", "Mural en vinil impreso", [["Trabajo", "Diseño, impresión e instalación"], ["Material", "Vinil impreso laminado para pared"]], "Una pared completa convertida en mural a todo color. Le da vida a pasillos, comedores y áreas comunes."],
  ["rotulacion-2", "rotulacion", "Rotulación de vehículo comercial", [["Trabajo", "Diseño e instalación"], ["Material", "Vinil impreso laminado"]], "Rotulación completa de vehículo con impresión y laminado de larga duración: logotipo, datos de contacto y marcas representadas."],
  ["rotulacion-3", "rotulacion", "Logotipo en vehículo", [["Trabajo", "Impresión e instalación"], ["Material", "Vinil laminado y troquelado"]], "Logotipo a gran tamaño, troquelado a la forma del diseño y aplicado sobre la carrocería, sin un fondo que lo encierre."],
  ["senalizacion-1", "senalizacion", "Señalización de proyectos residenciales", [["Trabajo", "Fabricación e instalación"], ["Técnica", "Identificación de áreas y señales de seguridad"]], "Identificación de áreas y señales de seguridad, como punto de encuentro y zonas de servicio, para que residentes y visitantes se orienten sin confusiones."],
  ["senalizacion-2", "senalizacion", "Avisos para el personal", [["Trabajo", "Diseño, impresión e instalación"], ["Material", "Placas rígidas impresas"]], "Avisos con las normas internas y la imagen de la empresa, instalados junto al punto de marcaje."],
  ["senalizacion-3", "senalizacion", "Placa de identificación de oficina", [["Trabajo", "Diseño, fabricación e instalación"], ["Material", "Acrílico con separadores cromados"]], "Placa para la puerta de cada departamento, con la franja de color de la marca, igual en todo el edificio."],
  ["placas-1", "placas", "Misión, visión y valores", [["Trabajo", "Diseño, fabricación e instalación"], ["Montaje", "Acrílico con separadores cromados"]], "La filosofía de la empresa en acrílico, impresa en los colores corporativos y montada con separadores cromados."],
  ["placas-2", "placas", "Directorio bilingüe de áreas", [["Trabajo", "Diseño, fabricación e instalación"], ["Material", "Acrílico con impresión a color"]], "Directorio en dos idiomas con flechas de dirección, para que los visitantes encuentren cada oficina sin tener que preguntar."],
  ["placas-3", "placas", "Juego de placas institucionales", [["Trabajo", "Diseño, fabricación e instalación"], ["Montaje", "Separadores cromados en pared"]], "Logo, misión, visión y valores en un mismo conjunto de acrílico, con las franjas de color de la marca. Ideal para recepciones y salas de espera."]
];
/* Descripción de cada foto, para lectores de pantalla y buscadores */
const FOTO={"letreros-1":"Backpanel azul del Domínico Americano Sports Complex, en lona tensada, detrás de una tarima",
 "letreros-2":"Letras corpóreas rojas de Tienda de Repuestos en la fachada del local",
 "letreros-3":"Logotipo en relieve de una firma de abogados sobre la pared de madera de su recepción",
 "impresion-1":"Tres banderolas roll-up impresas a todo color en una recepción",
 "impresion-2":"Brochure tríptico de productos La Sanjuanera, cerrado y abierto",
 "impresion-3":"Banners y figuras troqueladas en forma de palmeras para una campaña",
 "rotulacion-1":"Mural en vinil impreso que cubre una pared completa",
 "rotulacion-2":"Furgoneta amarilla y blanca de Esparsa del Caribe con rotulación completa",
 "rotulacion-3":"Logotipo troquelado a gran tamaño en el costado de una camioneta blanca",
 "senalizacion-1":"Estacionamiento con la letra B, señal de punto de encuentro y franja amarilla en la pared",
 "senalizacion-2":"Dos avisos para el personal instalados junto al punto de marcaje",
 "senalizacion-3":"Placa de acrílico con el texto Gerencia Área Comercial y separadores cromados",
 "placas-1":"Placa de acrílico con misión, visión y valores montada con separadores",
 "placas-2":"Directorio bilingüe azul y blanco con flechas de dirección",
 "placas-3":"Juego de placas institucionales de Midas Seguros en acrílico"};
const CATS={letreros:'Letreros',impresion:'Impresión',rotulacion:'Rotulación',senalizacion:'Señalización',placas:'Placas acrílicas'};
const ACC={impresion:'#22d3ee',letreros:'#f08d17',rotulacion:'#da0f48',senalizacion:'#fdbd12',placas:'#8b93ff'};
/* Tipo de empresa de cada trabajo. Solo los que se conocen con certeza; los demás salen en "Todos". */
const TIPO={'letreros-1':'educacion','placas-2':'educacion','letreros-2':'comercio','senalizacion-1':'construccion','rotulacion-2':'flotillas','rotulacion-3':'flotillas','letreros-3':'empresas','placas-1':'empresas','placas-3':'empresas','senalizacion-2':'empresas'};
const TIPOS_E={empresas:'Empresas',educacion:'Centros educativos',construccion:'Constructoras e inmobiliarias',salud:'Salud',comercio:'Comercios',flotillas:'Flotillas'};
/* Mini-casos: 'foto':['Qué necesitaba el cliente','Qué hicimos','Cómo quedó']. Aparecen en la ficha del trabajo cuando se completan. */
const CASOS={};
/* Cifras reales: ['número','qué cuenta']. La fila aparece cuando haya al menos una. */
const CIFRAS=[];
if(CIFRAS.length){$('cifras').innerHTML=CIFRAS.map(([n,t])=>`<li><b>${esc(n)}</b>${esc(t)}</li>`).join('');$('cifras').hidden=false}
let obra=0;
/* En la portada van tres; los demás están en galeria.html */
$('obras').innerHTML=['placas-3','placas-1','placas-2'].map(f=>{const i=OBRAS.findIndex(o=>o[0]===f),o=OBRAS[i];return `<button type="button" class="obra" data-o="${i}" style="--ac:${ACC[o[1]]}"><img src="${o[0]}.webp" loading="lazy" decoding="async" alt="${FOTO[o[0]]}"><em>${CATS[o[1]]}</em><i aria-hidden="true">+</i><b>${o[2]}</b></button>`}).join('');
const ver=i=>{obra=(i+OBRAS.length)%OBRAS.length;const o=OBRAS[obra];$('d-i').src=`${o[0]}-g.webp`;$('d-i').alt=FOTO[o[0]];$('d-t').textContent=o[2];$('d-m').innerHTML=o[3].map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');const cs=CASOS[o[0]];$('d-p').textContent=cs?'':o[4];if(cs)$('d-m').innerHTML+=['Qué necesitaba','Qué hicimos','Cómo quedó'].map((t,j)=>`<dt>${t}</dt><dd>${esc(cs[j])}</dd>`).join('');$('d-w').href=WA+encodeURIComponent(`Hola, ICG Creatividad. Vi en su sitio "${o[2]}" (${CATS[o[1]]}) y quiero cotizar algo así para mi empresa.${completar($('emp').value.trim())}`)};
document.querySelector('main').addEventListener('click',e=>{const b=e.target.closest('.obra');if(b){ver(+b.dataset.o);$('dlg').showModal()}});
$('d-a').addEventListener('click',()=>ver(obra-1));$('d-s').addEventListener('click',()=>ver(obra+1));$('d-c').addEventListener('click',()=>$('dlg').close());
$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))$('dlg').close()});
$('dlg').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')ver(obra-1);if(e.key==='ArrowRight')ver(obra+1)});

/* ---------- Cotizador ---------- */
const EJ={mvv:['','Ofrecer a nuestros clientes soluciones confiables, con un equipo comprometido y un servicio cercano.','Ser la empresa de referencia en nuestro sector por la calidad de lo que hacemos.','Responsabilidad\nRespeto\nTrabajo en equipo\nCumplimiento'],dir:['','Piso 1 - Recepción y caja\nPiso 2 - Administración\nPiso 3 - Recursos Humanos\nPiso 4 - Gerencia general'],area:['Sala de reuniones','Segundo piso'],med:['Bienvenidos','Es un gusto recibirle.']};
const VAC=()=>({mvv:['','','',''],dir:['',''],area:['',''],med:['','']});
const TIPOS={mvv:{n:'Misión, visión y valores',t:['Título principal','Misión','Visión','Valores'],m:[36,24]},dir:{n:'Directorio',t:['Título principal','Pisos y departamentos'],m:[24,36]},area:{n:'Identificación de área',t:['Título principal','Segunda línea (opcional)'],m:[16,6]},med:{n:'A su medida',t:['Título principal','Cuerpo del texto'],m:[40,20]}};
/* Texto que se ve en la placa: el que escribe el cliente o, mientras no lo haga, el de ejemplo (atenuado si ya empezó a escribir) */
const enD=!!document.getElementById('cotizador');
const verT=(k,i)=>{const T=S.txt[k],v=T[i].trim();if(v)return[T[i],0];if((k==='area'||k==='med')&&T.some(x=>x.trim()))return['',0];return[EJ[k][i],enD&&T.some(x=>x.trim())]};
const TAM=[[24,18],[36,24],[46,24]];
const OPC={fondo:['Transparente','Blanco','Negro','Color de su marca','Impresión full color'],gros:['4.5 mm (recomendado)','3 mm','Necesito asesoría'],esq:['Rectas','Redondeadas'],mon:['Separadores metálicos','Adherida a la pared']};
const nuevo=()=>({tipo:'mvv',an:36,al:24,fondo:OPC.fondo[4],gros:OPC.gros[0],esq:OPC.esq[0],mon:OPC.mon[0],col:'#3f2364',vis:'cerca',lg:true,inc:[1,1,1],txt:VAC(),items:[],sel:0});
let foto=null, bajada=false, S=nuevo(), logo=null, logoN='', logoR=1;
const chips=(id,name,ops,val)=>$(id).innerHTML=ops.map((o,i)=>{const [v,t]=Array.isArray(o)?o:[o,o];return `<label><input type="radio" name="${name}" id="${name}-${i}" value="${v}" ${v===val?'checked':''}><span>${t}</span></label>`}).join('');
const num=v=>String(Math.round(v*100)/100);

const ctx=document.createElement('canvas').getContext('2d');
const ancho=(t,b)=>{ctx.font=`${b?800:500} 100px ${b?'Montserrat':'Barlow'},sans-serif`;return ctx.measureText(t).width/100};
function envolver(t,w,s,b){const out=[];for(const p of t.split('\n')){let l='';for(const x of p.split(/\s+/)){const q=l?l+' '+x:x;if(l&&ancho(q,b)*s>w){out.push(l);l=x}else l=q}out.push(l)}return out}
/* Escribe texto dentro de una caja, reduciendo el tamaño hasta que quepa */
function caja(t,x,y,w,h,max,{b=false,c='#000',al='start',cy=false}={}){
 if(!t.trim())return'';let s=max,L;for(let i=0;i<60;i++){L=envolver(t,w,s,b);if(L.length*s*1.28<=h&&L.every(l=>ancho(l,b)*s<=w))break;s*=.93}
 const tx=al==='middle'?x+w/2:x, y0=cy?y+(h-L.length*s*1.28)/2:y;
 return `<g font-family="${b?'Montserrat':'Barlow'},sans-serif" font-weight="${b?800:500}" font-size="${s}" fill="${c}" text-anchor="${al}">${L.map((l,i)=>`<text x="${tx}" y="${y0+s*(1+i*1.28)}">${esc(l)}</text>`).join('')}</g>`}
const claro=h=>{const n=parseInt(h.slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))>150};

/* Arte de ejemplo a todo color: degradado y olas a partir del color de la marca */
const mezcla=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const color4=(w,h)=>{const c=mezcla(S.col,'#0a0f3c',claro(S.col)?.62:.3),m=Math.min(w,h),o=(y,a)=>`M0 ${h-y}C${w*.22} ${h-y-a} ${w*.4} ${h-y+a*.9} ${w*.62} ${h-y*.8}S${w*.88} ${h-y*2.1} ${w} ${h-y*2.4}V${h}H0Z`;
 return{g:[[0,mezcla(c,'#1c3fa8',.55)],[.5,c],[1,mezcla(c,'#b3124f',.55)]],p:[[`M${w} 0V${h*.62}C${w*.9} ${h*.5} ${w*.93} ${h*.26} ${w*.72} 0Z`,'#22d3ee',.16],[`M${w} 0V${h*.34}C${w*.94} ${h*.24} ${w*.95} ${h*.1} ${w*.84} 0Z`,'#da0f48',.5],[o(m*.13,m*.07),'#00a9c1',.85],[o(m*.095,m*.06),'#da0f48',1],[o(m*.06,m*.05),'#fdbd12',1]]}};
let nId=0;
function placa(x,y,w,h,solo){
 const m=Math.min(w,h),f=S.fondo,bg={Blanco:'#ffffff',Negro:'#17141c',Transparente:'#ffffff',[OPC.fondo[4]]:'#1a1450'}[f]||S.col;
 const osc=!claro(bg)||(solo==='real'&&f===OPC.fondo[0]),tx=solo&&solo!=='real'?'#eef1ff':osc?'#ffffff':'#2a2333',ti=solo&&solo!=='real'?'#eef1ff':f===OPC.fondo[3]?tx:osc?(claro(S.col)?S.col:'#ffffff'):(claro(S.col)?'#2a2333':S.col);
 const r=S.esq===OPC.esq[1]?m*.07:0,sep=S.mon===OPC.mon[0],pad=m*(sep?.13:.09),d=Math.min(sep?1.1:.35,m*(sep?.05:.02));
 const tr=f===OPC.fondo[0]?.6:1,is='so'+(nId=(nId+1)%9999)+'-'+Math.round(d*1000);
 /* Sombra en dos capas: una corta junto al borde y otra amplia y difusa; crece con la separación de la pared */
 let o=`<defs><filter id="${is}a" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="${d*.38}"/></filter><filter id="${is}b" x="-40%" y="-40%" width="180%" height="200%"><feGaussianBlur stdDeviation="${d*1.5}"/></filter></defs>${tr<1?`<g fill="none" stroke="#15122b" stroke-width="${m*.012}" filter="url(#${is}a)" opacity=".3"><rect x="${x+d*.4}" y="${y+d*1.3}" width="${w}" height="${h}" rx="${r}"/></g><rect x="${x+d*.4}" y="${y+d*1.3}" width="${w}" height="${h}" rx="${r}" fill="#15122b" opacity=".06" filter="url(#${is}b)"/>`:`<rect x="${x+d*.5}" y="${y+d*2.2}" width="${w}" height="${h}" rx="${r}" fill="#15122b" opacity=".3" filter="url(#${is}b)"/><rect x="${x+d*.2}" y="${y+d*.6}" width="${w}" height="${h}" rx="${r}" fill="#15122b" opacity=".32" filter="url(#${is}a)"/>`}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${bg}" ${f===OPC.fondo[0]?`fill-opacity="${S.vis==='foto'?.6:.42}"`:''} stroke="${osc?'#ffffff':'#8f84a3'}" stroke-opacity=".6" stroke-width="${Math.max(.12,m*.006)}"/>`;
 if(f===OPC.fondo[4]&&!solo){const a=color4(w,h),i='fc'+(nId=(nId+1)%9999)+'-'+Math.round(w*10)+'-'+Math.round(h*10)+S.col.slice(1)+(r?'r':'');o+=`<defs><linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1">${a.g.map(([p,c])=>`<stop offset="${p}" stop-color="${c}"/>`).join('')}</linearGradient><clipPath id="${i}c"><rect width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g transform="translate(${x} ${y})" clip-path="url(#${i}c)"><rect width="${w}" height="${h}" fill="url(#${i})"/>${a.p.map(([d,c,q])=>`<path d="${d}" fill="${c}" fill-opacity="${q}"/>`).join('')}</g>`}
 if(solo)o='';
 const X=x+pad,W=w-2*pad;let Y=y+pad,H=h-2*pad;
 const caj=([t,g],...a)=>{const r=caja(t,...a);return g&&r?`<g opacity=".34">${r}</g>`:r};
 /* Encabezado: logo, título principal o los dos */
 const cab=(hh,al)=>{const t=S.txt[S.tipo][0].trim(),L=logo&&S.lg!==false,a=L&&t?hh*.92:hh;
  if(L){const lw=Math.min(W,a*logoR);o+=`<image href="${logo}" x="${al==='middle'?X+(W-lw)/2:X}" y="${Y}" width="${lw}" height="${lw/logoR}"/>`;Y+=a*1.16;H-=a*1.16}
  if(t||!L){const b=L?hh*.72:hh;o+=caja(t||$('emp').value||'Su empresa',X,Y,W,b,b*.62,{b:true,c:ti,al,cy:true});Y+=b*1.22;H-=b*1.22}};
 if(S.tipo==='mvv'){cab(H*.2,'middle');const Q=[1,2,3].filter(i=>(S.inc||[1,1,1])[i-1]),n=Q.length,hor=w>=h*1.1,g=W*.05,cw=hor?(W-(n-1)*g)/n:W,ch=hor?H:H/n;
  Q.forEach((q,i)=>{const cx=hor?X+i*(cw+g):X,cy=hor?Y:Y+i*ch,k=Math.min(W*.0418,cw*.14,ch*.2);o+=caja(TIPOS.mvv.t[q],cx,cy,cw,k*1.3,k,{b:true,c:ti})+caj(verT('mvv',q),cx,cy+k*1.6,cw,ch-k*1.8,k*.62*(n<3?1.25:1),{c:tx})})}
 else if(S.tipo==='dir'){cab(H*.17,'start');const [tt,gh]=verT('dir',1),L=tt.split('\n').filter(l=>l.trim()),k=Math.min(H/Math.max(L.length,3),W*.3);let d='';
  L.forEach((l,i)=>{const p=l.split(/\s+-\s+/),yy=Y+i*k,a=p.length>1;d+=`<path d="M${X} ${yy}h${W}" stroke="${ti}" stroke-width="${k*.025}"/>`+(a?caja(p[0],X,yy,W*.28,k,Math.min(k*.4,W*.07),{b:true,c:ti,cy:true}):'')+caja(a?p.slice(1).join(' - '):l,a?X+W*.32:X,yy,a?W*.68:W,k,Math.min(k*.4,W*.075),{c:tx,cy:true})});o+=gh?`<g opacity=".34">${d}</g>`:d}
 else{const A=verT(S.tipo,0),B=verT(S.tipo,1),dos=B[0].trim(),uno=A[0].trim();
  if(logo&&S.lg!==false){const a=H*.36,lw=Math.min(W,a*logoR);o+=`<image href="${logo}" x="${X+(W-lw)/2}" y="${Y}" width="${lw}" height="${lw/logoR}"/>`;Y+=a*1.18;H-=a*1.18}
  const la=S.tipo==='med'?.44:.62;
  o+=(uno?caj(A,X,Y,W,dos?H*la:H,H*(S.tipo==='med'?.36:.5),{b:true,c:ti,al:'middle',cy:true}):'')+(dos?caj(B,X,uno?Y+H*(la+.02):Y,W,uno?H*(.98-la):H,H*(S.tipo==='med'?.17:.24),{c:tx,al:'middle',cy:true}):'')}
 if(sep&&!solo){const q=Math.min(.45,m*.045),e=Math.max(m*.055,q*1.5);for(const a of[x+e,x+w-e])for(const b of[y+e,y+h-e])o+=`<circle cx="${a}" cy="${b}" r="${q}" fill="#8b8b99"/><circle cx="${a-q*.2}" cy="${b-q*.2}" r="${q*.6}" fill="#d6d6e0"/>`}
 return o}

const valida=()=>S.an>=3&&S.al>=3&&Math.max(S.an,S.al)<=96&&Math.min(S.an,S.al)<=48;
function dibujar(){
 const ok=valida(),w=S.an,h=S.al;if(ok)piezas();
 $('e-med').textContent=ok?'':'Indique medidas entre 3" y 96" x 48". Para una placa mayor, escríbanos desde la sección de contacto.';
 for(const i of['an','al'])$(i).setAttribute('aria-invalid',!ok);
 const enFoto=S.vis==='foto',en3=S.vis==='3d';$('esc').toggleAttribute('hidden',enFoto||en3);if(enD)$('via').hidden=!en3;$('muro').hidden=!enFoto;$('m-ctl').hidden=!enFoto||!foto;document.querySelector('.vista')?.classList.toggle('libre',enFoto);
 if(!ok)return;
 if(enFoto){$('med').textContent=`${num(w)}" x ${num(h)}"`;return muro()}
 if(en3)return $('med').textContent=`${num(w)}" x ${num(h)}"`;
 const cx=72,cy=Math.min(42,96-h/2),x=cx-w/2,y=cy-h/2,sv=$('esc');let o=`<path fill="#dfe4fb" d="M-200-200h600v302h-600z"/><path fill="#fff" d="M-200 97h600v5h-600z"/><path fill="#56308a" d="M-200 102h600v100h-600z"/>`;
 if(S.vis==='pared'||S.vis==='conj'){let pl;if(S.vis==='conj'){const c=conjunto();sv.setAttribute('viewBox',c.vb.map(num).join(' '));pl=c.o;o=o.replaceAll('-200','-400').replaceAll('h600','h1000').replaceAll('h-600','h-1000').replace('v302','v502')}else{sv.setAttribute('viewBox','-10 -4 170 112');pl=placa(x,y,w,h)}
  o+=pl+`<ellipse cx="140" cy="104" rx="15" ry="1.8" fill="#3f2364" opacity=".35"/><circle cx="140" cy="41.5" r="4.6" fill="#7a4a2e"/><path fill="#24123d" d="M135.2 41c-.6-7 10.2-7 9.6 0-2-2.4-7-3-9.6 0z"/><path fill="#fdbd12" d="M137.8 45h4.4l.5 3c5 .5 7 3 7.4 8l1.400 18h-3.500l-1.700-13v14h-12.600V61l-1.700 13h-3.500l1.400-18c.4-5 2.400-7.500 7.400-8z"/><path fill="#3f2364" d="M133.700 75h12.600l-.6 28h-4.500l-1.200-22-1.200 22h-4.500z"/>`}
 else{const k=Math.max(w*1.3,h*1.3*1.52),kh=k/1.52,z=k/170;sv.setAttribute('viewBox',`${cx-k/2} ${cy-kh/2} ${k} ${kh}`);
  const yb=y+h+2.6*z*2,xl=x-2.6*z*2;
  o+=placa(x,y,w,h)+`<g stroke="#3f2364" stroke-width="${.5*z}" fill="none"><path d="M${x} ${yb}h${w}M${x} ${yb-1.5*z}v${3*z}M${x+w} ${yb-1.5*z}v${3*z}M${xl} ${y}v${h}M${xl-1.5*z} ${y}h${3*z}M${xl-1.5*z} ${y+h}h${3*z}"/></g><g font-family="Montserrat,sans-serif" font-weight="700" font-size="${5.6*z}" fill="#3f2364" text-anchor="middle"><text x="${cx}" y="${yb+6*z}">${num(w)}"</text><text transform="translate(${xl-2.200*z} ${cy}) rotate(-90)">${num(h)}"</text></g>`}
 sv.innerHTML=o;$('med').textContent=S.vis==='conj'?`${total()} placas`:`${num(w)}" x ${num(h)}"`;
 sv.setAttribute('aria-label',S.vis==='conj'?`Vista previa del proyecto: ${S.items.map(p=>p.n+' x '+titulo(p)).join(', ')}`:`Vista previa: ${TIPOS[S.tipo].n}, ${num(w)} por ${num(h)} pulgadas`);
}
function textos(){const k=S.tipo,t=TIPOS[k],AY={mvv:['Vacío, usa el nombre de su empresa'],dir:['Vacío, usa el nombre de su empresa','Uno por línea. Ejemplo: Piso 1 - Recepción'],area:['Oficina, sala o departamento'],med:[]}[k];
 $('textos').innerHTML=t.t.map((n,i)=>{const largo=(k==='mvv'&&i)||(i&&k!=='area'),op=k==='mvv'&&i;
  return `<div class="cam${op&&!S.inc[i-1]?' no':''}"><div class="cab"><label class="c" for="t${i}">${n}</label>${op?`<label class="inc"><input type="checkbox" data-inc="${i-1}" ${S.inc[i-1]?'checked':''} aria-label="Incluir ${n.toLowerCase()}"><span>Incluir</span></label>`:''}</div>${largo?`<textarea id="t${i}" data-t="${i}" rows="${k==='dir'?5:3}"></textarea>`:`<input id="t${i}" data-t="${i}" autocomplete="off">`}${AY[i]?`<p class="ay">${AY[i]}</p>`:''}</div>`}).join('')
  +(k==='area'?'<div id="noms" hidden><label class="c" for="t-nom">Nombre de cada placa (uno por línea)</label><textarea id="t-nom" rows="3"></textarea></div>':'');
 t.t.forEach((_,i)=>{const c=$('t'+i);c.value=S.txt[k][i];c.placeholder=EJ[k][i]||$('emp').value||'Su empresa'});if($('t-nom'))$('t-nom').value=S.items[S.sel]?.nom||''}
/* Dibujo pequeño de cada tipo, con el nombre y los colores del cliente */
function mini(k,p){const G=S;S={...S,vis:'cerca',lg:true,inc:[1,1,1],txt:VAC(),fondo:OPC.fondo[4],esq:OPC.esq[0],mon:OPC.mon[0],...p,tipo:k};const [w,h]=p?[p.an,p.al]:TIPOS[k].m,e=Math.min(50/w,33/h),o=`<g transform="translate(${30-w*e/2} ${20-h*e/2}) scale(${e})">${placa(0,0,w,h)}</g>`;S=G;return o}
const minis=()=>{for(const k in TIPOS)$('mi-'+k).innerHTML=mini(k)};
/* Fichas de tipo en el diseñador: imagen y nombre */
const fichasT=()=>document.querySelectorAll('#tipos label').forEach(l=>{const k=l.firstElementChild.value,p=l.querySelector('span');p.innerHTML=`<svg viewBox="0 0 60 41" id="mi-${k}" aria-hidden="true"></svg><b>${TIPOS[k].n}</b>`});
function pintar(){
 chips('tipos','tipo',Object.entries(TIPOS).map(([k,v])=>[k,v.n]),S.tipo);chips('tams','tam',TAM.map(t=>[t.join('x'),`${t[0]}" x ${t[1]}"`]),S.an+'x'+S.al);
 chips('fondos','fondo',OPC.fondo,S.fondo);chips('gros','gros',OPC.gros,S.gros);chips('esq','esq',OPC.esq,S.esq);chips('mon','mon',OPC.mon,S.mon);
 $('fijos').hidden=S.tipo!=='mvv';$('libres').hidden=S.tipo==='mvv';$('an').value=S.an;$('al').value=S.al;$('col').value=S.col;$('v-'+S.vis).checked=true;$('lg-si').checked=S.lg!==false;fichasT();textos();lista();todo()}
/* ---------- Proyecto: una o varias placas ----------
   Cada placa guarda sus medidas, acabados, textos y cantidad. El formulario edita siempre la placa S.sel; color, logo y empresa son del proyecto. */
const CP=['tipo','an','al','fondo','gros','esq','mon','lg','inc'];
const pieza=(o={})=>({tipo:'mvv',an:36,al:24,fondo:OPC.fondo[4],gros:OPC.gros[0],esq:OPC.esq[0],mon:OPC.mon[0],lg:true,inc:[1,1,1],n:1,nom:'',...o,txt:{...VAC(),...o.txt}});
const guarda=()=>{const p=S.items[S.sel];if(p){for(const c of CP)p[c]=S[c];p.txt=S.txt}};
const abre=i=>{S.sel=i;const p=S.items[i];for(const c of CP)S[c]=p[c];S.txt=p.txt};
const sirve=p=>p.an>=3&&p.al>=3&&Math.max(p.an,p.al)<=96&&Math.min(p.an,p.al)<=48;
const titulo=p=>p.tipo==='area'?p.txt.area[0].trim()||TIPOS.area.n:p.tipo==='med'?`A su medida${p.txt.med[0].trim()?': '+p.txt.med[0].trim():''}`:TIPOS[p.tipo].n;
const med=p=>`${num(p.an)}" x ${num(p.al)}"`;
const JUEGO=[{j:'mvv',tipo:'mvv'},...[['recepcion','Recepción',18,12],['direccion','Dirección',12,8],['oficinas','Oficina',8,3]].map(([j,t,an,al])=>({j,tipo:'area',an,al,txt:{area:[t,'']},...(j==='oficinas'?{mon:OPC.mon[1]}:{})}))];
const faltan=()=>JUEGO.filter(g=>!S.items.some(p=>p.j===g.j||(g.tipo==='mvv'&&p.tipo==='mvv')));
const nombres=p=>p.tipo==='area'&&p.n>1?p.nom.split('\n').map(x=>x.trim()).filter(Boolean):[];
function ficha(p,k){const t=TIPOS[p.tipo],v=S.items.length>1;
 const e=t.t.map((c,i)=>{const x=(p.txt[p.tipo][i]||'').trim();return x&&!(p.tipo==='mvv'&&i&&!p.inc[i-1])?`${c.replace(' (opcional)','')}: ${x}`:''}).filter(Boolean),L=nombres(p);if(p.tipo==='mvv'&&p.inc.includes(0))e.unshift('Lleva: '+t.t.slice(1).filter((_,i)=>p.inc[i]).join(' y ').toLowerCase());if(logo&&p.lg===false)e.push('Sin logo');if(L.length)e.push('Nombres: '+L.join(', '));
 const a=[p.gros==='Necesito asesoría'?'grosor por definir':'acrílico de '+p.gros.replace(' (recomendado)',''),p.fondo.toLowerCase().replace('impresión ',''),'esquinas '+p.esq.toLowerCase(),p.mon.toLowerCase()];
 return v?`${k+1}. ${titulo(p)}\n${med(p)} (ancho x alto), cantidad: ${p.n}\nAcabado: ${a.join(', ')}${e.length?'\n'+e.join('\n'):''}`
  :`${p.n} ${p.n>1?'placas':'placa'}: ${t.n}\nMedidas: ${med(p)} (ancho x alto)\nAcrílico: ${p.gros.replace(' (recomendado)','')}\nFondo: ${p.fondo}\nEsquinas: ${p.esq}\nMontaje: ${p.mon}${e.length?'\n'+e.join('\n'):''}`}
const total=()=>S.items.reduce((a,p)=>a+p.n,0);
function mensaje(){guarda();const v=S.items.length>1,lug=$('lug').value.trim(),nom=$('nom').value.trim(),ad=[logoN&&'mi logo',bajada&&'la imagen de la placa',foto&&'la foto de mi pared'].filter(Boolean).join(', ').replace(/, ([^,]*)$/,' y $1');
 return `Hola, ICG Creatividad. Solicito cotización de ${v?'un proyecto de placas acrílicas':'placas acrílicas'}.\n\nEmpresa: ${$('emp').value.trim()}${nom?'\nContacto: '+nom:''}${lug?'\nInstalación en: '+lug:''}\nColor de marca: ${S.col}\n\n${S.items.map(ficha).join('\n\n')}${v?`\n\nTotal: ${total()} placas`:''}${ad?`\n\nAdjunto ${ad} en esta conversación.`:''}\n\n${v?'Lo necesito':'La necesito'} para: `}
/* La lista se actualiza sin rehacerse mientras se escribe, para no perder el cursor */
function lista(rehacer){guarda();const L=$('lista'),v=S.items.length>1;
 if(rehacer||L.children.length!==S.items.length)L.innerHTML=S.items.map((p,k)=>`<li><div><b></b><span></span></div><label>Cantidad<input type="number" inputmode="numeric" min="1" max="999" step="1" value="${p.n}" data-n="${k}"></label>${v?`<div class="ac"><button type="button" data-e="${k}">Editar</button><button type="button" data-q="${k}">Quitar</button></div>`:''}</li>`).join('');
 S.items.forEach((p,k)=>{const l=L.children[k],t=titulo(p);l.classList.toggle('on',v&&k===S.sel);l.querySelector('b').textContent=t;l.querySelector('span').textContent=med(p)+(sirve(p)?'':' · Revise las medidas');l.querySelector('input').setAttribute('aria-label',`Cantidad de ${t}, ${med(p)}`);
  const e=l.querySelector('[data-e]');if(e){e.textContent=k===S.sel?'En edición':'Editar';e.setAttribute('aria-label',`Editar ${t}, ${med(p)}`);e.setAttribute('aria-pressed',k===S.sel);l.querySelector('[data-q]').setAttribute('aria-label',`Quitar ${t}, ${med(p)}`)}});
 $('total').textContent=v?`Total: ${total()} placas de ${S.items.length} tipos, en una sola solicitud.`:'';$('edi').textContent=v?`Está editando: ${titulo(S.items[S.sel])}`:'';
 const q=!faltan().length;$('juego').hidden=q;$('juego-n').hidden=q;$('l-conj').hidden=!v;if(!v&&S.vis==='conj'){S.vis='cerca';$('v-cerca').checked=true;dibujar()}
 const m=$('noms');if(m)m.hidden=!(S.tipo==='area'&&S.items[S.sel]?.n>1)}
function cambia(i,foco){abre(i);pintar();lista(true);if(foco)$('lista').querySelector(`[data-e="${i}"]`)?.focus({preventScroll:true})}
/* Todas las placas del proyecto a una misma escala, junto a la persona */
function conjunto(){const G={sel:S.sel};guarda();const filas=[];let f=null;const an=122,sep=9;
 for(const p of S.items.filter(sirve)){const b=Math.max(p.an,17);if(!f||f.w+b>an){f={w:0,h:0,p:[]};filas.push(f)}f.p.push([p,f.w]);f.w+=b+sep;f.h=Math.max(f.h,p.al)}
 const H=filas.reduce((a,l)=>a+l.h+16,0),y0=Math.min(Math.max(8,46-H/2),86-H),alto=Math.max(112,108-y0+4),ancho=alto*170/112;let y=y0,o='';
 for(const l of filas){for(const [p,x] of l.p){const px=66-(l.w-sep)/2+x+(Math.max(p.an,17)-p.an)/2,py=y+(l.h-p.al)/2;abre(S.items.indexOf(p));o+=placa(px,py,p.an,p.al)+`<text x="${px+p.an/2}" y="${y+l.h+5.5}" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="700" font-size="3.1" fill="#3f2364">${med(p)}${p.n>1?`<tspan x="${px+p.an/2}" dy="4.4">${p.n} placas</tspan>`:''}</text>`}y+=l.h+16}
 abre(G.sel);return{o,vb:[65-ancho/2+10,108-alto,ancho,alto]}}
function todo(){guarda();document.documentElement.style.setProperty('--mc',S.col);dibujar();minis();demos();lista();try{sessionStorage.setItem('icg-placa',JSON.stringify({items:S.items,sel:S.sel}))}catch{}$('wa1').href=WA+encodeURIComponent(mensaje());$('ml1').href=correo('Cotización de placas acrílicas',mensaje())}
$('fp').addEventListener('submit',e=>e.preventDefault());
$('fp').addEventListener('input',e=>{const t=e.target;
 if(t.name==='tipo'){S.tipo=t.value;[S.an,S.al]=TIPOS[S.tipo].m;$('an').value=S.an;$('al').value=S.al;$('fijos').hidden=S.tipo!=='mvv';$('libres').hidden=S.tipo==='mvv';if(S.tipo==='mvv')chips('tams','tam',TAM.map(t=>[t.join('x'),`${t[0]}" x ${t[1]}"`]),S.an+'x'+S.al);textos()}
 else if(t.name==='tam')[S.an,S.al]=t.value.split('x').map(Number);
 else if(t.id==='an'||t.id==='al')S[t.id]=+t.value;
 else if(t.id==='col')S.col=t.value;
 else if(t.id==='t-nom')S.items[S.sel].nom=t.value;
 else if(t.dataset.n)S.items[+t.dataset.n].n=Math.min(999,Math.max(1,Math.round(+t.value||1)));
 else if(t.dataset.t)S.txt[S.tipo][+t.dataset.t]=t.value;
 else if(t.dataset.inc){const q=S.inc.slice();q[+t.dataset.inc]=t.checked?1:0;if(q.includes(1))S.inc=q;else t.checked=true;t.closest('.cam').classList.toggle('no',!t.checked)}
 else if(t.id==='lg-si')S.lg=t.checked;
 else if(t.name in OPC)S[t.name]=t.value;
 else if(t.id==='emp'&&t.value.trim()){$('e-emp').textContent='';t.removeAttribute('aria-invalid')}
 if(t.type!=='file')todo()});
document.querySelectorAll('[name=vis]').forEach(r=>r.addEventListener('change',()=>{S.vis=r.value;dibujar()}));
const verLogo=(m='')=>{$('logo-n').textContent=logo?'Cambiar logo':'Agregar logo';$('logo-v').hidden=!logo;if(logo)$('logo-i').src=logo;$('logo-e').textContent=m};
$('logo').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{if(logo)URL.revokeObjectURL(logo);logo=u;logoN=f.name;logoR=(im.naturalWidth/im.naturalHeight)||1;S.lg=true;$('lg-si').checked=true;verLogo();todo()};im.onerror=()=>{URL.revokeObjectURL(u);verLogo('No se pudo leer. Use PNG o JPG.')};im.src=u});
$('logo-q').addEventListener('click',()=>{if(logo)URL.revokeObjectURL(logo);logo=null;logoN='';verLogo();todo();$('logo').focus()});
/* Los cuatro pasos: uno a la vista. La vista previa queda siempre arriba o al lado */
let pasoD=0;const PD=[...document.querySelectorAll('.pz')],TD=[...document.querySelectorAll('#pzn button')];
const irPaso=(n,foco)=>{if(!PD.length)return;pasoD=n;PD.forEach((p,i)=>p.hidden=i!==n);TD.forEach((b,i)=>{i===n?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current');b.classList.toggle('ya',i<n)});
 $('pz-a').hidden=!n;$('pz-s').hidden=n===3;$('pz-s').textContent=['Siguiente: textos y logo','Siguiente: acabado','Siguiente: cotización'][n]||'';
 if(foco){const c=document.querySelector('.cot'),h=PD[n].querySelector('h2');h.focus({preventScroll:true});if(c.getBoundingClientRect().top<0||foco===2)c.scrollIntoView({block:'start',behavior:'auto'})}};
$('pzn').addEventListener('click',e=>{const b=e.target.closest('button');if(b)irPaso(TD.indexOf(b),1)});
$('pz-a').addEventListener('click',()=>irPaso(pasoD-1,1));$('pz-s').addEventListener('click',()=>{if(!pasoD&&!valida())return $('an').focus();irPaso(pasoD+1,1)});
$('mas').addEventListener('click',()=>{if(!valida()){irPaso(0);return $('an').focus()}guarda();S.items.push(pieza({tipo:'area',an:TIPOS.area.m[0],al:TIPOS.area.m[1],txt:{area:['','']}}));cambia(S.items.length-1);irPaso(0,1)});
$('juego').addEventListener('click',()=>{guarda();const n=faltan().map(g=>pieza(g));S.items.push(...n);S.vis='conj';cambia(S.sel);$('v-conj').checked=true;$('lista').querySelector('[data-e]')?.focus({preventScroll:true})});
$('lista').addEventListener('click',e=>{const d=e.target.dataset;if(d.e!==undefined){S.vis='cerca';cambia(+d.e);irPaso(1,1)}else if(d.q!==undefined){guarda();S.items.splice(+d.q,1);cambia(Math.min(S.sel>+d.q?S.sel-1:S.sel,S.items.length-1),true)}});
$('lista').addEventListener('change',e=>{const k=e.target.dataset.n;if(k!==undefined)e.target.value=S.items[+k].n});
const falta=()=>{guarda();const mal=S.items.findIndex(p=>!sirve(p));if(mal>=0){if(mal!==S.sel)cambia(mal);irPaso(0);$('an').focus();return true}if($('emp').value.trim())return false;$('e-emp').textContent='Escriba el nombre de su empresa para preparar la cotización.';$('emp').setAttribute('aria-invalid','true');irPaso(3);$('emp').focus();return true};
for(const i of['wa1','ml1'])$(i).addEventListener('click',e=>{if(falta())e.preventDefault()});

/* ---------- Su placa, pieza por pieza ----------
   Dibujo en líneas con proyección isométrica: a = giro, b = altura de la vista, ab = 1 separada, 0 armada. */
const D={a:.62,b:-.34,ab:1,ta:.62,tb:-.34,tab:1,on:-1,raf:0,arte:''};
function piezas(){
 const sep=S.mon===OPC.mon[0];
 for(const b of $('acab').children)b.setAttribute('aria-pressed',S.fondo===OPC.fondo[+b.dataset.f]);
 $('h-med').textContent=`Cortamos el acrílico a su medida: ${num(S.an)}"\u00a0x\u00a0${num(S.al)}".`;$('h-mon').textContent=sep?'Colocamos los separadores metálicos que sujetan la placa y la despegan de la pared.':'Preparamos el adhesivo que fija la placa a la pared, sin herrajes a la vista.';
 const k=Math.min(96/S.an,62/S.al);D.w=S.an*k;D.h=S.al*k;D.sep=sep;{const r=$('rots')?.children[2]?.firstElementChild,n=sep?'Separadores':'Adhesivo';if(r&&r.textContent!==n){r.textContent=n;r.an=0}}D.arte=`<g transform="scale(${k})">${placa(-S.an/2,-S.al/2,S.an,S.al,true)}</g>`;gira();if(tresD){clearTimeout(D.esp);D.esp=setTimeout(()=>arma3d(),110)}}
function gira(){
 const {w,h,sep,ab}=D,ca=Math.cos(D.a),sa=Math.sin(D.a),cb=Math.cos(D.b),sb=Math.sin(D.b),n=v=>v.toFixed(2);
 const gr=1.6,z=[0,2+ab*30,(sep?7:2.6)+ab*80,(sep?7:2.6)+.2+ab*80],zt=z[3]+gr+(sep?ab*20:0),mz=zt/2;
 const P=(x,y,q)=>[x*ca+(q-mz)*sa,y*cb+x*sa*sb-(q-mz)*ca*sb],M=q=>{const o=P(0,0,q);return `matrix(${n(ca*100)/100} ${n(sa*sb*100)/100} 0 ${n(cb*100)/100} ${n(o[0])} ${n(o[1])})`};
 const m=Math.min(w,h),r=S.esq===OPC.esq[1]?m*.07:0,rect=(x,y,a,b,e='')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(a)}" height="${n(b)}" ${e}/>`;
 const e=Math.max(m*.09,2.4),R=Math.max(Math.min(m*.045,2.4),1),C=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[a*(w/2-e),b*(h/2-e)]);
 const plano=(q,c)=>`<g transform="${M(q)}">${c}</g>`,lin=(a,b)=>`<path d="M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}"/>`,aros=q=>C.map(([x,y])=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(q)}"/>`).join('');
 const cruz=C.map(([x,y])=>`<path d="M${n(x-1.8)} ${n(y)}h3.6M${n(x)} ${n(y-1.8)}v3.6"/>`).join('');
 const wx=w/2+9,wy=h/2+8,capa=[];
 capa[0]=plano(0,rect(-wx,-wy,2*wx,2*wy,'fill="#0a0f3c" fill-opacity=".55"')+(sep?cruz:rect(-w/2,-h/2,w,h,'stroke-dasharray="4 4"')));
 if(sep){const l=4.6,u=Math.hypot(sa,ca*sb)||1,dx=-ca*sb/u,dy=-sa/u;/* costados del cilindro */
  capa[1]=plano(z[1],C.map(([x,y])=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(R)}" fill="#0e1442"/>`).join(''))+C.map(([x,y])=>{const A=P(x,y,z[1]),B=P(x,y,z[1]+l);return lin([A[0]+dx*R,A[1]+dy*R],[B[0]+dx*R,B[1]+dy*R])+lin([A[0]-dx*R,A[1]-dy*R],[B[0]-dx*R,B[1]-dy*R])}).join('')+plano(z[1]+l,C.map(([x,y])=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(R)}" fill="#152060"/>`).join(''))}
 else capa[1]=plano(z[1],[-.32,0,.32].map(f=>rect(-w*.4,f*h-h*.03,w*.8,h*.06,'fill="#152060"')).join(''));
 const at=z[3],af=z[3]+gr,cx=w/2-r*.3,cy=h/2-r*.3;
 capa[3]=plano(at,rect(-w/2,-h/2,w,h,`rx="${n(r)}" fill="#22d3ee" fill-opacity=".05"`))+[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>lin(P(a*cx,b*cy,at),P(a*cx,b*cy,af))).join('')+plano(af,rect(-w/2,-h/2,w,h,`rx="${n(r)}" fill="#22d3ee" fill-opacity=".1"`)+(sep?aros(R*.55):''));
 capa[2]=plano(z[2],rect(-w/2,-h/2,w,h,`rx="${n(r)}" stroke-dasharray="none"`)+D.arte+(sep?aros(R*.55):''));
 const tapa=sep?plano(zt,C.map(([x,y])=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(R)}" fill="#152060"/>`).join('')):'',cl=i=>'p'+(D.on<0?'':D.on===i?' on':' off');
 const eje=i=>sep&&ab>.05?`<g class="eje">${C.map(([x,y])=>lin(P(x,y,z[i]+(i===1?4.6:i===3?gr:0)),P(x,y,i===3?zt:z[i+1]))).join('')}</g>`:'';
 $('d3').innerHTML=capa.map((c,i)=>`<g class="${cl(i)}">${c}</g>${eje(i)}`).join('')+`<g class="${cl(1)}">${tapa}</g>`}
const sigue=()=>{D.raf=0;let q=0;for(const [k,t,v] of[['a','ta',.14],['b','tb',.14],['ab','tab',.09]]){const d=D[t]-D[k];if(Math.abs(d)>.002){D[k]+=quieto?d:d*v;q=1}else D[k]=D[t]}gira();if(q)D.raf=requestAnimationFrame(sigue)};
const mira=()=>{if(!D.raf)D.raf=requestAnimationFrame(sigue)};
/* ---------- La historia: se reproduce sola mientras se ve; no depende del avance de la página ---------- */
let tresD=null,paso3=0;
const via=$('via'),pin=via.querySelector('.stg')||via,RO=[...$('rots').children],LI=[...$('pasos').children],HB=[...$('hnav').children];
const DUR=[1.8,6.4,3.8,3.6,5,9.5,8.5];/* segundos de cada paso */
let fin3=0,manual=quieto?1.7:0,corre=!quieto,aVista=false,listo3=false,rel=0;
function historia(){
 const p=manual,i=Math.min(6,Math.floor(p));
 HB.forEach((b,n)=>b.style.setProperty('--q',Math.min(1,Math.max(0,p-n)).toFixed(3)));
 if(i!==paso3||!historia.ok){historia.ok=1;paso3=i;LI.forEach((l,n)=>l.classList.toggle('on',n===i));HB.forEach((b,n)=>n===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
  D.on=[-1,-1,2,3,1,-1,-1][i];D.tab=i===1?1:i>1&&i<5?.35:0;if(!tresD)mira()}
 tresD?.ir(quieto?[.5,1.7,2.72,3.5,4.55,5.84,7][i]:p,!historia.ya);historia.ya=1}
const rotulo=()=>{$('rep').textContent=manual>=7?'Repetir':corre?'Pausar':'Reproducir';$('rep').hidden=quieto};
let tAnt=0;
const reloj=t=>{rel=0;if(!corre||!aVista||!listo3||quieto){tAnt=0;return}
 const dt=tAnt?Math.min(.1,(t-tAnt)/1000):0;tAnt=t;manual=Math.min(7,manual+dt/DUR[Math.min(6,Math.floor(manual))]);
 if(manual>=7){manual=7;historia();if((fin3+=dt)<2.6){rel=requestAnimationFrame(reloj);return}fin3=0;corre=false;pin.classList.add('corta');setTimeout(()=>{if(manual>=7){salta(0);corre=true;sigueHist()}setTimeout(()=>pin.classList.remove('corta'),160)},420);return}historia();if(corre)rel=requestAnimationFrame(reloj)};
const sigueHist=()=>{rotulo();if(!rel)rel=requestAnimationFrame(reloj)};
const salta=n=>{fin3=0;manual=n;historia.ya=0;historia()};
new IntersectionObserver(L=>{aVista=L[L.length-1].intersectionRatio>.5;if(aVista)sigueHist()},{threshold:[0,.5,.75]}).observe(pin);
$('rep').addEventListener('click',()=>{if(manual>=7){salta(0);corre=true}else corre=!corre;sigueHist()});
$('hnav').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.h;if(quieto){salta(n+.9);return}salta(n+.001);corre=true;sigueHist()});
/* Dibuja el arte de la placa en un lienzo, con las mismas letras del cotizador */
function arte3d(x,a,b,modo){
 const w=S.an,h=S.al,k=a/w,g=document.createElementNS('http://www.w3.org/2000/svg','g'),guia=modo==='guia';
 const vis=S.vis;g.innerHTML=placa(0,0,w,h,guia?'guia':'real');
 x.save();x.scale(k,b/h);
 if(guia){const m=Math.min(w,h),r=S.esq===OPC.esq[1]?m*.07:0,q=m*.012;x.fillStyle='rgba(20,50,130,.42)';x.beginPath();x.roundRect(0,0,w,h,r);x.fill();
  x.strokeStyle='rgba(34,211,238,.28)';x.lineWidth=q*.35;x.beginPath();const c=m/8;for(let i=c;i<w;i+=c){x.moveTo(i,0);x.lineTo(i,h)}for(let i=c;i<h;i+=c){x.moveTo(0,i);x.lineTo(w,i)}x.stroke();
  x.strokeStyle='#22d3ee';x.lineWidth=q;x.beginPath();x.roundRect(q,q,w-2*q,h-2*q,r);x.stroke();x.setLineDash([m*.03,m*.02]);x.lineWidth=q*.6;x.strokeRect(m*.05,m*.05,w-m*.1,h-m*.1);x.setLineDash([])}
 else if(modo==='texto'){}
 else if(S.fondo===OPC.fondo[4]){const c=color4(w,h),l=x.createLinearGradient(0,0,w,h);c.g.forEach(([p,q])=>l.addColorStop(p,q));x.fillStyle=l;x.fillRect(0,0,w,h);for(const [d,q,o] of c.p){x.globalAlpha=o;x.fillStyle=q;x.fill(new Path2D(d))}x.globalAlpha=1}
 else{x.fillStyle={Blanco:'#ffffff',Negro:'#15121b',Transparente:'rgba(255,255,255,.07)'}[S.fondo]||S.col;x.fillRect(0,0,w,h)}
 if(modo!=='fondo')for(const e of g.querySelectorAll('text,path,image')){const v=n=>+e.getAttribute(n)||0;
  if(e.tagName==='text'){const p=e.parentNode;x.font=`${p.getAttribute('font-weight')} 100px ${p.getAttribute('font-family')}`;const s=+p.getAttribute('font-size');x.fillStyle=guia?'#bff5ff':p.getAttribute('fill');x.textAlign=p.getAttribute('text-anchor')==='middle'?'center':'left';x.save();x.translate(v('x'),v('y'));x.scale(s/100,s/100);x.fillText(e.textContent,0,0);x.restore()}
  else if(e.tagName==='path'){x.strokeStyle=guia?'#22d3ee':e.getAttribute('stroke');x.lineWidth=v('stroke-width');x.stroke(new Path2D(e.getAttribute('d')))}
  else if(logoImg){x.globalAlpha=guia?.75:1;x.drawImage(logoImg,v('x'),v('y'),v('width'),v('height'));x.globalAlpha=1}}
 x.restore()}
let logoImg=null;
const arma3d=()=>{const f=()=>{try{const fi=[S.an,S.al,S.esq,S.mon,S.fondo,claro(S.col),!!tresD].join();if(tresD&&tresD.fi===fi&&S.fondo!==OPC.fondo[0])return tresD.arte();if(tresD)tresD.fi=fi;tresD?.arma({oscura:S.fondo==='Blanco'||(S.fondo===OPC.fondo[3]&&claro(S.col)),w:S.an,h:S.al,redonda:S.esq===OPC.esq[1],separadores:S.mon===OPC.mon[0],clara:S.fondo===OPC.fondo[0],arte:arte3d})}catch(e){sencilla()}};
 if(logo&&logoImg?.src!==logo){const i=new Image();i.onload=()=>{logoImg=i;f()};i.onerror=()=>{logoImg=null;f()};i.src=logo}else{if(!logo)logoImg=null;f()}};
const sencilla=()=>{pin.classList.remove('en3d');pin.classList.add('sin3');try{tresD?.fin()}catch{}tresD=null;gira();mira()};
/* El 3D se descarga solo al acercarse a esta sección. Los equipos lentos se quedan con el dibujo en líneas */
const puede3d=()=>{const n=navigator,c=n.connection||{},q=window.ICG_3D;if(q)return q==='si';if(c.saveData||/2g|3g/.test(c.effectiveType||'')||n.deviceMemory<=2||n.hardwareConcurrency<=2)return false;
 try{const g=document.createElement('canvas').getContext('webgl2',{failIfMajorPerformanceCaveat:true});g?.getExtension('WEBGL_lose_context')?.loseContext();return!!g}catch{return false}};
const yaLista=()=>{if(!listo3){listo3=true;sigueHist()}};
const trae3d=()=>{if(!puede3d()){pin.classList.add('sin3');return yaLista()}setTimeout(yaLista,5000);const t=document.createElement('script');t.src='placa3d.js';t.onerror=()=>{pin.classList.add('sin3');yaLista()};t.onload=async()=>{try{await document.fonts?.ready;await Promise.all(['800 40px Montserrat','500 40px Barlow'].map(f=>document.fonts?.load(f)))}catch{}
 try{let d=Math.min(devicePixelRatio||1,innerWidth<=900?1.5:1.75),mal=0;tresD=window.ICG3D($('c3'),{movil:innerWidth<=900});pin.classList.add('en3d');tresD.rotulos((op,L)=>{for(let i=0;i<3;i++){const e=RO[i],q=op&&L[i];if(!e)continue;e.style.opacity=q?op:0;if(!q)continue;e.style.transform=`translate(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px)`;const t=e.firstElementChild,m=(t.an||=t.offsetWidth)/2+6,W=pin.clientWidth;t.style.marginLeft=2*(Math.min(W-m,Math.max(m,q[0]))-q[0])+'px'}});
  const mide=()=>{const w=pin.clientWidth,h=pin.clientHeight;if(w&&h)tresD?.talla(w,h,d)};mide();new ResizeObserver(mide).observe(pin);
  if(!window.ICG_3D)tresD.lento(ms=>{if(ms>42&&d>1){d=1;mide()}else if(ms>110){if(++mal>=3)sencilla()}else mal=0});
  $('c3').addEventListener('webglcontextlost',sencilla);arma3d();historia.ya=0;historia()}catch(e){sencilla()}yaLista()};document.head.append(t)};
new IntersectionObserver((L,o)=>{if(L.some(e=>e.isIntersecting)){o.disconnect();trae3d()}},{rootMargin:'900px 0px'}).observe(enD?via:$('historia'));
pin.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||quieto)return;const b=pin.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*2-1,y=(e.clientY-b.top)/b.height*2-1;if(tresD)tresD.mira(x,y);else{D.ta=.6-x*.3;D.tb=-.32-y*.2;mira()}});
$('acab').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.fondo=OPC.fondo[+b.dataset.f];chips('fondos','fondo',OPC.fondo,S.fondo);todo()});
alAnimar.push(()=>{manual=0;corre=true;historia.ya=0;historia();sigueHist()});rotulo();

/* ---------- Su marca en cada servicio ---------- */
const VM={impresion:0,letreros:0,rotulacion:0,senalizacion:5,placas:0},FT={impresion:0,letreros:0,rotulacion:0,senalizacion:0,placas:0}; /* FT: se ve la foto del trabajo real */
let SV='letreros',cerca=false; /* servicio a la vista */
const nomb=()=>$('emp').value.trim()||'Su empresa';
/* Texto en una línea (o dos si es largo) que siempre cabe en su espacio */
function rot(t,x,y,w,h,c,{al='middle',max=99,ex='',una=false}={}){let L=[t];const u=t.split(' ');if(!una&&u.length>1&&ancho(t,true)*h*.8>w*1.25){let m=1,b=1e9;for(let i=1;i<u.length;i++){const d=Math.max(ancho(u.slice(0,i).join(' '),true),ancho(u.slice(i).join(' '),true));if(d<b){b=d;m=i}}L=[u.slice(0,m).join(' '),u.slice(m).join(' ')]}
 const z=Math.min(max,h/L.length*(L.length>1?.9:.82),w/Math.max(...L.map(l=>ancho(l,true)))),X=al==='middle'?x+w/2:x;
 return `<g font-family="Montserrat,sans-serif" font-weight="800" font-size="${z.toFixed(2)}" fill="${c}" text-anchor="${al}" ${ex}>${L.map((l,i)=>`<text x="${X}" y="${(y+h/2+z*(.36+(i-(L.length-1)/2)*1.05)).toFixed(2)}">${esc(l)}</text>`).join('')}</g>`}
/* Fondo de marca con las olas, para impresos, vallas y vehículos */
function marcaFC(id,w,h,r=0){const c=S.col,o=(y,a)=>`M0 ${h-y}C${w*.22} ${h-y-a} ${w*.4} ${h-y+a} ${w*.62} ${h-y*.8}S${w*.88} ${h-y*1.9} ${w} ${h-y*2.200}V${h}H0Z`,m=Math.min(w,h),d=claro(c)?mezcla(c,'#000000',.22):mezcla(c,'#ffffff',.24);
 return `<clipPath id="${id}"><rect width="${w}" height="${h}" rx="${r}"/></clipPath><g clip-path="url(#${id})"><rect width="${w}" height="${h}" fill="${c}"/><path d="M${w} 0V${h*.7}C${w*.86} ${h*.56} ${w*.9} ${h*.24} ${w*.6} 0Z" fill="${d}" opacity=".55"/><path d="${o(m*.2,m*.09)}" fill="${d}"/><path d="${o(m*.12,m*.07)}" fill="${claro(c)?mezcla(c,'#000000',.6):'#ffffff'}"/></g>`}
const en=(x,y,g,ex='')=>`<g transform="translate(${x} ${y})${ex}">${g}</g>`,som=(x,y,w,h,r=0,o=.22)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#1a1440" opacity="${o}"/>`;
const lineas=(x,y,w,n,p=9,c='#c3c8e4')=>Array.from({length:n},(_,i)=>`<rect x="${x}" y="${y+i*p}" width="${w*(i===n-1?.6:1)}" height="3" rx="1.500" fill="${c}"/>`).join('');
const ESC={"totem":{"p":[[507.7, 41.1], [763.0, 25.5], [763.0, 673.2], [506.9, 661.7]]},"cartel":{"v":[[232.3, 29.8], [1016.2, 97.2], [1015.3, 522.8], [233.3, 538.2]]},"h100":{"l":[[397.3,61.0],[911.7,200.3],[912.7,431.3],[410.3,498.7]],"a":[[180.3,174.3],[393.3,63.0],[409.7,498.0],[192.0,461.0]]},"triptico":{"a1":[[590.7,33.3],[734.0,84.1],[558.4,325.6],[411.6,269.0]],"a2":[[734.0,84.1],[882.7,146.8],[711.3,394.0],[558.4,325.6]],"a3":[[882.7,146.8],[1031.5,219.7],[866.1,472.7],[711.3,394.0]],"b1":[[366.5,234.4],[498.9,345.0],[304.2,610.2],[164.1,496.1]],"b2":[[501.6,344.3],[649.9,409.7],[459.5,681.9],[306.8,610.2]],"c":[[696.3,431.8],[849.9,491.1],[665.6,772.3],[507.2,705.2]]},"flyer":{"f1":[[402.6,69.5],[700.6,234.8],[376.3,637.5],[71.6,457.0]],"f2":[[825.0,140.4],[1133.4,308.2],[826.3,717.8],[509.9,534.3]]},"van":{"foto":[[0,0],[1200,0],[1200,825],[0,825]],"l":[[250,234],[755,204],[755,567],[250,541]],"a":[[803,200],[1097,208],[1103,552],[815,567]]},"acr":{"p":[[331.1,49.3],[980.7,185.5],[980.7,665.6],[331.1,784.2]]},"acrt":{"p":[[331.1,49.3],[980.7,185.5],[980.7,665.6],[331.1,784.2]]},"papel":{"hoja":[[372.0,13.3],[713.2,99.0],[452.0,493.4],[82.0,372.5]],"sobre":[[639.5,289.5],[1097.4,425.8],[990.3,652.4],[508.1,489.8]],"t1":[[283.5,476.4],[514.1,552.1],[441.1,663.6],[205.0,581.2]],"t2":[[621.4,585.6],[875.5,670.6],[811.2,791.6],[551.2,698.7]]},"carpeta":{"tapa":[[424.0,82.7],[653.3,39.1],[325.8,369.8],[106.4,385.3]],"cerrada":[[766.4,253.6],[1084.7,410.7],[799.1,781.8],[464.2,591.3]],"dentro":[[423.2,82.6],[709.8,226.2],[405.3,557.8],[106.2,386.2]],"foto":[[0,0],[1200,0],[1200,825],[0,825]]},"luminoso":{"l":[[255.0,304.7],[932.8,104.4],[932.8,291.6],[255.0,436.4]]},"fletras":{"w":[[255.0,304.7],[932.8,104.4],[932.8,291.6],[255.0,436.4]],"l":[[254.6,304.5],[932.6,104.1],[932.6,291.4],[254.6,436.3]],"l1":[[244.7,300.5],[926.8,95.8],[926.8,285.4],[244.7,433.4]],"f":[[237.5,297.5],[922.6,89.7],[922.6,281.0],[237.5,431.2]],"p":[[249.4,302.4],[929.5,99.7],[929.5,288.2],[249.4,434.7]],"p1":[[248.0,301.8],[928.8,98.6],[928.8,287.4],[248.0,434.3]]},"papeleria":{"hoja":[[197.3,144.4],[627.0,136.4],[649.2,659.4],[124.1,671.4]],"t1":[[809.2,233.6],[995.1,257.8],[991.4,346.4],[799.0,320.4]],"t2":[[820.4,417.3],[1016.8,411.5],[1036.7,512.5],[832.8,518.7]]},"brochure":{"a":[[251.4,140.7],[497.0,129.7],[504.6,613.7],[278.7,651.2]],"b":[[497.0,129.7],[713.2,144.5],[704.1,664.2],[504.6,613.7]],"c":[[713.2,144.5],[936.2,133.1],[910.9,625.3],[704.1,664.2]]},"rollup":{"r":[[447.6,62.3],[735.9,67.5],[733.1,730.5],[450.9,738.6]]},"valla":{"v":[[188.9,99.3],[981.4,163.8],[999.9,482.1],[166.6,452.4]]},"letras":{"l1":[[119.4,119.8],[1040.0,184.1],[1050.0,397.1],[106.8,362.9]],"som":[[136.5,144.9],[1044.1,205.2],[1054.1,416.2],[124.5,385.2]],"l":[[121.7,126.4],[1031.4,189.1],[1041.1,399.8],[109.3,366.4]]},"acm":{"l":[[119.4,119.8],[1040.0,184.1],[1050.0,397.1],[106.8,362.9]]},"acrilico":{"l":[[119.6,120.3],[1039.3,184.5],[1049.3,397.3],[107.0,363.1]]},"vitrina":{"v":[[-78.8,60.2],[854.6,108.7],[853.0,657.0],[-73.9,702.3]],"p":[[878.0,109.9],[1143.1,123.7],[1139.4,725.8],[876.0,742.9]]},"placa":{"p":[[34.1,94.7],[1165.9,94.7],[1165.9,660.6],[34.1,660.6]]},"salida":{"s":[[161.0,169.4],[771.2,203.1],[772.5,446.0],[157.4,441.3]]},"obra":{"s":[[377.0,108.0],[814.4,127.3],[815.1,683.7],[376.3,700.1]]},"oficina":{"s":[[180.2,186.8],[893.2,207.7],[893.5,462.2],[179.8,466.1]]},"furgoneta":{"f":[[96.7,245.1],[716.4,232.5],[715.5,544.3],[100.2,526.7]],"rt":[[178.8,480.4],[347.4,483.9],[348.6,668.1],[180.7,659.5]]},"camion":{"f":[[151.4,199.7],[778.9,170.7],[779.0,507.4],[151.2,496.6]]}};
/* Coloca un plano de w x h en las cuatro esquinas que ocupa dentro de la escena */
function enPlano(w,h,q){const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,dx=x1-x2,dy=y1-y2,ex=x3-x2,ey=y3-y2,sx=x0-x1+x2-x3,sy=y0-y1+y2-y3,D=dx*ey-ex*dy,g=(sx*ey-ex*sy)/D,k=(dx*sy-sx*dy)/D;
 return `matrix3d(${[(x1-x0+g*x1)/w,(y1-y0+g*y1)/w,0,g/w,(x3-x0+k*x3)/h,(y3-y0+k*y3)/h,0,k/h,0,0,1,0,x0,y0,0,1].map(v=>+v.toFixed(9)).join()})`}
/* Capa: [plano, ancho, alto, dibujo, mezcla, estilo]. El dibujo usa sus propias unidades; t es la escala de nitidez */
const capa=(e,[q,w,h,g,m='mu',st=''])=>{const p=typeof q==='string'?ESC[e][q]:q,t=Math.max(1,Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])/w);return `<svg class="${m}" viewBox="0 0 ${w} ${h}" width="${(w*t).toFixed(1)}" height="${(h*t).toFixed(1)}" style="transform:${enPlano(w*t,h*t,p)};${st}" aria-hidden="true">${g}</svg>`};
const tinta=c=>claro(c)?'#1a1440':'#fff',legible=c=>claro(c)?mezcla(c,'#000000',.55):c;
const entre=(a,b,f)=>a.map((p,i)=>[p[0]+(b[i][0]-p[0])*f,p[1]+(b[i][1]-p[1])*f]);
/* Una línea o dos: la que deje el nombre más grande, con preferencia por una */
const enUna=(n,w,h)=>Math.min(h*.8,w/ancho(n,true))>h*.36;
/* Marca del cliente: su logo si ya lo subió; si no, su inicial y su nombre */
const firma=(x,y,w,h,c,m,mi='#ffffff',iz=0)=>{if(logo){const a=Math.min(w,h*logoR),b=a/logoR;return `<image href="${logo}" x="${x+(iz?0:(w-a)/2)}" y="${y+(h-b)/2}" width="${a}" height="${b}"/>`}
 const n=nomb(),g=h*.86,sp=h*.2,t=rot(n,0,0,w-g-sp,h,c,{al:'start',max:h*.8,una:enUna(n,w-g-sp,h)}),z=+t.match(/font-size="([\d.]+)/)[1],a=Math.max(...[...t.matchAll(/">([^<]*)<\/text>/g)].map(k=>ancho(k[1].replace(/&\w+;/g,'x'),true)*z)),X=x+(iz?0:1)*Math.max(0,(w-g-sp-a)/2),Y=y+h/2,p=k=>Array.from({length:6},(_,i)=>{const r=(i*60-90)*Math.PI/180;return (X+g/2+Math.cos(r)*g/2*k).toFixed(1)+' '+(Y+Math.sin(r)*g/2*k).toFixed(1)}).join('L');
 return `<path d="M${p(1)}Z" fill="${m}"/><path d="M${p(.8)}Z" fill="none" stroke="${claro(m)?mi==='#ffffff'?'#1a1440':mi:mi}" stroke-width="${(g*.035).toFixed(2)}" opacity=".7"/>`+rot([...n][0].toUpperCase(),X,Y-g*.32,g,g*.64,claro(m)&&mi==='#ffffff'?'#1a1440':mi,{max:g*.52})+`<g transform="translate(${X+g+sp} ${y})">${t}</g>`};
const fotito=(x,y,w,h,c)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 92 66" preserveAspectRatio="xMidYMid slice" style="position:static;opacity:1"><rect width="92" height="66" fill="${mezcla(c,'#ffffff',.6)}"/><path d="M6 66V26h20v40zM30 66V12h24v54zM58 66V34h28v32z" fill="${mezcla(c,'#ffffff',.18)}"/><path d="${[10,17].map(a=>[31,39,47,55].map(b=>`M${a} ${b}h5v4h-5z`).join('')).join('')}${[34,41,48].map(a=>[18,26,34,42,50].map(b=>`M${a} ${b}h4v4h-4z`).join('')).join('')}${[63,72].map(a=>[40,48,56].map(b=>`M${a} ${b}h6v4h-6z`).join('')).join('')}" fill="#fff" opacity=".75"/></svg>`;
const CORTE={"a1":"M0.4 228.4L46.1 228.5L24.6 220.6L0.6 212.8ZM100.2 0.0L0.3 -0.1L0.4 212.0L100.2 212.0Z","a2":"M0.2 0.0L0.2 212.0L24.3 214.3L50.8 215.4L74.2 214.5L100.1 212.2L100.4 210.3L100.3 0.7L99.0 0.1L72.3 3.1L52.6 3.9L30.3 3.0Z","a3":"M0.7 -0.0L0.2 0.3L0.1 211.7L0.7 212.1L48.3 211.9L83.2 212.3L84.4 211.9L99.6 212.3L100.3 211.1L100.2 -0.1Z","b1":"M0.4 -0.1L0.0 2.0L0.1 212.0L26.5 211.1L49.5 210.9L99.8 212.2L100.3 211.8L100.2 0.0L64.5 -1.3L32.9 -1.0L33.0 -1.5L34.3 -2.3L74.4 -17.7L34.1 -17.8L32.8 -17.5L32.9 -1.0Z","b2":"M0.7 -0.0L0.2 0.2L-0.0 4.9L0.2 211.9L100.0 212.3L100.3 0.7L99.5 -0.1Z","c":"M0.4 0.2L0.2 1.5L0.3 211.9L100.0 212.4L100.3 211.8L100.1 0.4L97.9 -0.1L52.6 -1.6L24.7 -1.2Z","f1":"M140.1 -0.0L64.0 -0.3L43.6 -0.0L0.9 -0.2L0.1 0.0L0.1 216.0L1.6 215.8L25.5 215.9L29.2 215.6L33.2 214.7L37.0 213.2L40.4 210.9L41.3 210.0L41.4 209.2L45.4 203.9L45.9 200.8L46.7 191.8L46.3 173.1L45.6 161.5L47.9 140.5L50.4 123.8L64.1 121.4L76.9 119.5L88.5 118.5L100.1 118.8L111.6 120.4L118.5 120.7L128.4 120.2L134.3 116.5L134.7 116.7L137.0 113.8L138.3 111.1L139.2 108.0L140.1 99.4Z"};
/* Panel impreso: el arte se recorta con la forma real de la hoja en la foto */
const pan=(n,w,h,g)=>[n,w,h,CORTE[n]?`<clipPath id="k${n}"><path d="${CORTE[n]}"/></clipPath><g clip-path="url(#k${n})">${g}</g>`:g];
const parr=(x,y,L,c,z=5,a=1.420,b=500)=>`<g font-family="Barlow,sans-serif" font-weight="${b}" font-size="${z}" fill="${c}">${L.map((l,i)=>`<text x="${x}" y="${(y+i*z*a).toFixed(1)}">${l}</text>`).join('')}</g>`;
const icono=(x,y,r,f,k,i)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/><g transform="translate(${x} ${y}) scale(${r/12})" fill="none" stroke="${k}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${['M-5 0l4 4 7-8','M0-6a4.500 4.500 0 0 1 4.500 4.500C4.500 2 0 6.500 0 6.500S-4.500 2-4.500-1.500A4.500 4.500 0 0 1 0-6zM0-2.500v2','M0-6a6 6 0 1 0 .01 0M0-3v3.500l2.500 1.500','M-6-4H6V5H-6zM-6-4L0 1 6-4'][i]}"/></g>`;
const VANB='M1092 141L1089.5 136L1085.5 131L1080.5 128L1076 126.5L1063.5 125L1043.5 120.5L1005.5 115.5L926.5 109.5L855.5 107.5L796 107.5L795 108.5L768 109L760 110.5L615.5 124.5L459 138.5L294 155L280.5 155.5L266.5 158.5L259.5 162L247 171L226 192.5L208.5 214L187 244.5L188 245.5L227 236.5L236 234.5L236.5 235L235.5 390L186.5 395.5L177 398L156 401L151.5 406L145 408.5L135.5 407.5L127 405L124.5 403.5L116.5 405L115.5 406L120.5 470L177.5 536L179 534.5L220 536.5L223.5 539L225.5 537L243.5 538L247 541L250 538.5L421.5 548.5L424.5 551.5L427.5 548.5L537 554.5L540 557.5L540.5 562.5L539.5 568L538.5 594L535 598L533.5 598.5L522 598.5L508.5 597L432 592.5L430.5 591.5L425.5 592L412 590.5L329.5 585.5L272 580.5L253.5 579.5L252 578.5L246.5 579L231 577.5L223.5 578L222.5 577L191.5 575L186.5 573.5L182 569L179.5 561L176.5 545.5L175 543.5L174 544.5L170.5 559L170.5 595L171.5 596L219 595.5L222 596.5L225 596L242 597L256.5 599L259 598.5L269.5 600L302 602L313 603.5L315 603L325.5 604.5L326.5 604L421.5 612L422.5 613L427 612.5L430 613L431 614L432.5 613L434.5 615L436.5 613L439.5 614L471 616L472 617L473 616L474.5 617.5L475.5 616.5L486 617L489 620L491.5 617.5L494.5 620.5L493 622L496 624.5L497 623L495 621L498 618L501.5 621L500 622.5L501.5 624L505 623.5L510 624.5L511 623.5L510 622.5L513 619.5L516 622L518.5 619.5L519.5 620.5L520.5 620L523.5 623L522 624.5L523 625.5L527.5 626L528.5 625L527 623.5L530 620.5L533.5 623.5L532 625L534 626.5L536 626.5L537 625.5L535.5 624L538.5 621L540.5 621L542 622.5L543 621.5L546 621.5L548.5 623L550 622L552 623.5L553.5 622.5L555.5 624.5L557 623L560 623L561.5 624.5L562.5 623.5L569 624L570 623L570 621L569 620L570 618.5L568 615L570.5 611.5L569 610L569 608.5L570 607.5L570 585L572.5 565.5L572 563.5L573.5 560.5L571 556.5L576.5 542.5L580 537.5L587 531L594.5 527.5L601 526L618 525L629.5 526L639.5 528L646.5 530.5L655.5 535.5L658 531.5L661.5 522L663.5 520L668.5 511.5L672 508L680.5 507.5L720 509.5L730 509L735.5 510L758.5 510.5L759.5 509.5L760 414.5L761.5 391L765.5 374L778 361.5L782.5 361L786.5 357L790.5 355L800 355.5L806 357.5L811.5 357L811.5 510.5L812.5 511.5L816.5 512L816.5 520L819 522.5L820.5 539.5L820.5 544L818.5 546L818.5 564L819.5 565L899 561.5L957.5 558L960.5 561L964 557.5L1101 550L1102.5 548.5L1102.5 500L1103.5 499L1103.5 464L1102.5 461L1102.5 455.5L1104 451L1104.5 357L1130.5 354.5L1132.5 353L1129.5 310.5L1127.5 300.5L1128 299L1126 288.5L1123.5 285.5L1122.5 280.5L1122.5 274.5L1125 271.5L1123.5 269L1123 260.5L1122 258.5L1119.5 242.5L1118.5 241.5L1117.5 242.5L1117.5 271L1099.5 271L1099.5 238L1117.5 238L1118.5 237L1116 223L1111 206L1105.5 182L1093 146.5ZM949 479L946 482L935 485L932.5 486.5L933 511L935 518.5L932 521.5L899.5 523.5L839 525.5L837.5 524L837 524.5L835.5 522L836 516L833.5 491.5L832 490L825 490L822.5 492L819.5 489L818 473.5L822 470L944.5 466.5L948 470ZM213.5 395.5L221.5 395.5L224.5 398.5L226.5 417.5L226 433.5L225 439.5L222 442.5L214 442L211 439L209 432L208 423.5L208.5 406L210 399ZM997.5 392L1008 392.5L1012.5 397.5L1014 405L1014.5 422.5L1013 435L1010.5 443L1006.5 447L1004.5 447.5L993.5 447.5L989.5 443.5L988.5 438.5L988 413L989.5 401.5L991 396L994.5 392.5ZM793 229.5L811.5 230L811 265.5L792.5 265ZM923.5 127.5L926 121L927 121.5L929.5 120L940 120L970 122L972 128L971.5 131L970 133.5L961.5 134L939.5 132.5L926 132.5L923.5 129Z',SEPA='M-.2-.2H36.2V24.2H-.2ZM2.05 0.87L2.03 1.02L1.98 1.17L1.89 1.30L1.78 1.42L1.65 1.52L1.50 1.60L1.35 1.64L1.19 1.65L1.05 1.62L0.92 1.57L0.81 1.48L0.73 1.37L0.68 1.25L0.66 1.11L0.68 0.96L0.73 0.82L0.81 0.68L0.92 0.56L1.05 0.46L1.19 0.39L1.35 0.34L1.50 0.33L1.65 0.35L1.78 0.41L1.89 0.49L1.98 0.60L2.03 0.73ZM36.01 0.90L35.99 1.05L35.92 1.20L35.81 1.34L35.66 1.46L35.49 1.55L35.30 1.62L35.10 1.66L34.90 1.67L34.71 1.64L34.54 1.58L34.40 1.49L34.30 1.38L34.23 1.25L34.21 1.11L34.23 0.96L34.30 0.82L34.40 0.68L34.54 0.56L34.71 0.47L34.90 0.39L35.10 0.35L35.30 0.35L35.49 0.37L35.66 0.43L35.81 0.52L35.92 0.63L35.99 0.76ZM35.99 23.08L35.97 23.22L35.90 23.36L35.79 23.47L35.64 23.56L35.47 23.62L35.28 23.65L35.08 23.65L34.87 23.61L34.68 23.54L34.51 23.45L34.37 23.33L34.26 23.19L34.20 23.05L34.17 22.90L34.20 22.76L34.26 22.63L34.37 22.51L34.51 22.42L34.68 22.36L34.87 22.33L35.08 22.33L35.28 22.37L35.47 22.43L35.64 22.53L35.79 22.65L35.90 22.78L35.97 22.93ZM2.13 23.11L2.11 23.26L2.05 23.39L1.96 23.50L1.85 23.59L1.70 23.64L1.55 23.67L1.38 23.66L1.22 23.62L1.06 23.54L0.92 23.44L0.81 23.32L0.72 23.19L0.67 23.04L0.65 22.90L0.67 22.76L0.72 22.63L0.81 22.52L0.92 22.43L1.06 22.37L1.22 22.35L1.38 22.35L1.55 22.39L1.70 22.46L1.85 22.56L1.96 22.68L2.05 22.82L2.11 22.96Z';
const DEMO={
 impresion(v){const c=S.col,t=tinta(c),n=nomb(),tc=legible(c),g='#b4b8c6';
  const d2=mezcla(c,claro(c)?'#000000':'#ffffff',.28),ren=(x,y,w,k,q,f=g,z=2)=>lineas(x,y,w,k,q,f).replace(/height="3"/g,`height="${z}"`);
  if(v===0)return ['papel',[['hoja',210,290,`<path d="M150 0H210V46z" fill="${c}"/><path d="M210 46V74L186 28z" fill="${d2}"/><path d="M0 254L30 290H0z" fill="${d2}"/><path d="M0 268L70 290H0z" fill="${c}"/>`+firma(16,16,118,26,tc,c,'#ffffff',1)+`<rect x="16" y="64" width="54" height="2.600" fill="${tc}"/>`+ren(16,78,176,7,10)+ren(16,158,176,6,10)+`<path d="M16 246h56" stroke="#8a90a5" stroke-width="1.200"/>`+ren(100,270,92,2,6,tc,1.6)],
   ['sobre',242,120,`<path d="M186 0H242V52z" fill="${c}"/><path d="M242 52V86L220 32z" fill="${d2}"/><path d="M0 108H242V120H0z" fill="${c}"/>`+firma(14,12,112,26,tc,c,'#ffffff',1)+ren(14,46,54,3,6,g,1.6)+ren(122,66,84,3,10,g,2.2)],
   ['t1',90,54,`<rect x="-1" y="-1" width="92" height="56" fill="${c}"/><path d="M90 0V54H62z" fill="${d2}" opacity=".75"/><path d="M0 0H26L0 26z" fill="${d2}" opacity=".5"/>`+firma(8,15,66,24,t,t,c)],
   ['t2',90,54,`<path d="M70 0H90V30z" fill="${c}"/><path d="M90 30V54H78z" fill="${d2}"/>`+firma(7,6,56,15,tc,c,'#ffffff',1)+`<rect x="7" y="27" width="14" height="1.400" fill="${tc}"/>`+ren(7,33,46,3,5,g,1.5)]]];
  if(v===4){const T=`<rect x="-1" y="-1" width="231" height="307" fill="${c}"/><path d="M229 0V150L110 0z" fill="${d2}" opacity=".8"/><path d="M229 150V230L166 71z" fill="${t}" opacity=".12"/><path d="M0 305V214L92 305z" fill="${d2}" opacity=".8"/><path d="M92 305h11L0 203v11z" fill="${t}" opacity=".9"/>`+firma(26,116,177,58,t,t,c)+`<rect x="120" y="272" width="84" height="2.400" fill="${t}" opacity=".8"/><rect x="150" y="279" width="54" height="2.400" fill="${t}" opacity=".8"/>`;
   return ['carpeta',[['tapa',229,305,T],['foto',1200,825,`<path d="M188.9 434.2L191.1 430.7C196.1 427.9 211.5 418.2 221.1 413.8C230.7 409.4 239.4 406.0 248.9 404.0C258.4 402.0 267.8 401.3 277.8 401.6C287.8 401.9 298.0 403.0 308.9 405.6C319.8 408.2 316.6 403.4 343.3 417.1C370.0 430.8 461.9 483.7 469.3 487.8L405.6 558.0Z" fill="${c}"/>`],['dentro',229,305,firma(112,252,98,28,claro(c)?t:'#eceef4',claro(c)?t:'#eceef4',c),'no'],['cerrada',229,305,T]],.32]}
  if(v===1){const f=(x)=>`<rect x="-4" y="-6" width="108" height="224" fill="${x}"/>`,cu=claro(c)?t:'#ffffff',P=['Trabajamos con cuidado cada','detalle, para que usted reciba','un resultado a la altura de','su empresa y de sus clientes.'],Q=['Atención cercana','y a tiempo, desde','el primer día.'],it=(y,i,h)=>icono(18,y,8,c,t,i)+rot(h,31,y-10,60,9,tc,{al:'start',max:7.5})+parr(31,y+5,Q,'#4a5068',4.6);
   return ['triptico',[pan('a1',100,212,`<path d="M-4-6H104V52L-4 84z" fill="${c}"/><path d="M40-6H104V52L78 59.700z" fill="${d2}" opacity=".8"/>`+rot('Nosotros',12,20,76,18,t,{al:'start',max:14})+parr(12,102,[...P,'',...P],'#4a5068',5.2)+`<rect x="12" y="172" width="24" height="2" fill="${tc}"/>`+parr(12,184,['Calidad y compromiso'],tc,6,1,600)),
    pan('a2',100,212,f(c)+`<path d="M-4 218V130L104 190V218z" fill="${d2}" opacity=".85"/><path d="M-4 130V122L104 182V190z" fill="${cu}" opacity=".9"/><path d="M104-6V60L56-6z" fill="${d2}" opacity=".7"/>`+rot('Nuestros',12,38,76,16,t,{al:'start',max:13})+rot('servicios',12,54,76,16,t,{al:'start',max:13})+parr(12,84,P,t,5.2)),
    pan('a3',100,212,rot('Por qué elegirnos',12,16,78,12,tc,{al:'start',max:9,una:true})+it(52,0,'Calidad')+it(90,2,'Puntualidad')+it(128,1,'Cercanía')+`<path d="M-4 218V186L104 158V218z" fill="${c}"/><path d="M-4 218V200L70 218z" fill="${d2}"/>`),
    pan('b1',100,212,f(c)+`<path d="M-4-6H60L-4 74z" fill="${d2}" opacity=".85"/><path d="M60-6H70L-4 86V74z" fill="${cu}" opacity=".9"/><path d="M104 218H30L104 126z" fill="${d2}" opacity=".7"/>`+rot('Estamos',14,84,74,15,t,{al:'start',max:13})+rot('para servirle',14,99,74,15,t,{al:'start',max:13})+parr(14,128,P,t,5.2)),
    pan('b2',100,212,firma(12,20,76,22,tc,c)+icono(18,76,6,c,t,3)+parr(29,74.500,['Escríbanos','809-555-0100'],'#4a5068',5.4)+icono(18,98,6,c,t,1)+parr(29,96.500,['Visítenos','Santo Domingo'],'#4a5068',5.4)+icono(18,120,6,c,t,2)+parr(29,118.500,['Horario','Lunes a viernes'],'#4a5068',5.4)+`<path d="M-4 218V170L104 146V218z" fill="${c}"/><path d="M104 146V218H50z" fill="${d2}" opacity=".85"/>`),
    pan('c',100,212,f(c)+`<path d="M104-6V96L34-6z" fill="${d2}" opacity=".8"/><path d="M-4 218V150L104 208V218z" fill="${d2}" opacity=".85"/><path d="M-4 150V143L104 201V208z" fill="${cu}" opacity=".9"/>`+firma(10,84,80,26,t,t,c)+`<rect x="38" y="122" width="24" height="1.600" fill="${t}"/>`)]]}
  if(v===5){const cu=claro(c)?t:'#ffffff',it=(y,i,h,p)=>icono(26,y,10,c,t,i)+rot(h,43,y-12,80,12,tc,{al:'start',max:10})+parr(43,y+8,[p],'#4a5068',6.4);
   return ['flyer',[pan('f1',140,216,`<path d="M-6-6H146V40L-6 62z" fill="${c}"/><path d="M96-6H146V40L112 45z" fill="${d2}" opacity=".85"/>`+rot('Nuestros servicios',14,12,112,24,t,{al:'start',max:15,una:true})+it(82,0,'Calidad','En cada detalle de su pedido.')+it(110,2,'Puntualidad','')+`<path d="M-6 222V170L146 222z" fill="${c}"/>`),
    ['f2',140,216,`<rect x="-1" y="-1" width="142" height="218" fill="${c}"/><path d="M141-1V92L62-1z" fill="${d2}" opacity=".85"/><path d="M-1 217V150L141 186V217z" fill="${d2}" opacity=".9"/><path d="M-1 150V143L141 179V186z" fill="${cu}" opacity=".9"/>`+firma(14,16,86,24,t,t,c,1)+rot('Visítenos',14,72,112,28,t,{al:'start',max:23})+rot('hoy mismo',14,97,112,28,t,{al:'start',max:23})+parr(14,134,['Con gusto le atendemos.'],t,7.5)+rot('809-555-0100',14,188,112,16,t,{al:'start',max:12})]]]}
  if(v===2)return ['rollup',[['r',128,299,marcaFC('ra',128,299)+rot(n,10,34,108,64,t,{max:27})+`<rect x="48" y="106" width="32" height="2.500" fill="${t}"/>`+fotito(14,122,100,72,c)+lineas(22,208,84,3,9,t).replace(/height="3"/g,'height="2.500" opacity=".85"')]]];
  const ed=(x,w,h,f,p)=>`<rect x="${x}" y="${128-h}" width="${w}" height="${h}" fill="${f}"/>`+Array.from({length:Math.floor((h-8)/11)},(_,i)=>`<rect x="${x+5}" y="${134-h+i*11}" width="${w-10}" height="5" fill="${p}" opacity=".8"/>`).join(''),
   dato=(x,y,w,l)=>parr(x,y,[l],'#3b415c',6.4,1,600)+`<path d="M${x} ${y+12}h${w}" stroke="#9aa0b8" stroke-width=".9"/>`;
  return ['cartel',[['v',338,180,`<path d="M212-1H339V129H168z" fill="${mezcla(c,'#ffffff',.8)}"/>`+ed(206,34,58,mezcla(c,'#ffffff',.5),'#ffffff')+ed(288,40,74,mezcla(c,'#ffffff',.42),'#ffffff')+ed(236,56,102,c,mezcla(c,'#ffffff',.72))+`<path d="M-1 128H339V181H-1z" fill="#ffffff"/><path d="M-1 126H339V130H-1z" fill="${c}"/>`
    +firma(20,17,150,32,tc,c,'#ffffff',1)+`<path d="M-1 62H186L168 112H-1z" fill="${c}"/><path d="M186 62h9l-18 50h-9z" fill="${d2}"/>`+rot('PROYECTO EN',20,66,144,21,t,{al:'start',max:18,una:true})+rot('CONSTRUCCIÓN',20,87,144,21,t,{al:'start',max:18,una:true})
    +dato(20,143,92,'Obra')+dato(124,143,92,'Propietario')+dato(228,143,90,'Constructora')+dato(20,163,92,'Ubicación')+dato(124,163,92,'Permiso')+dato(228,163,90,'Teléfono')]]]},
 letreros(v){const c=S.col,n=nomb(),W=560,H=100,M=522,B=ESC.fletras.w;
  /* Los tres nacen en el plano de la pared (B). Primero la sombra de contacto, pegada a la base; luego una sombra corta y difusa hacia abajo, como la luz de la foto. */
  const sombra=(f,a=1)=>[['w',M,H,f('#05060a',3*a,9*a),'mu','filter:blur(5px);--k:.5'],['w',M,H,f('#05060a',1.2*a,3.4*a),'mu','filter:blur(1.5px);--k:.72'],['w',M,H,f('#030408',.3,.9),'mu','filter:blur(.6px);--k:.85']];
  const caja=(f,x,y)=>`<path d="M-.8-.6H${M}L${M+x} ${y*.5}V${H+y}H${x*.4}L-.8 ${H}z" fill="${f}"/>`;
  /* luz de la fachada: algo más de cielo a la izquierda, más apagada a la derecha y abajo */
  const luz=(k=1)=>`<defs><linearGradient id="lf" x2="1" y2=".3"><stop stop-color="#fff" stop-opacity="${.16*k}"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0b0c14" stop-opacity="${.3*k}"/></linearGradient><linearGradient id="lb" x2="0" y2="1"><stop offset=".55" stop-color="#0b0c14" stop-opacity="0"/><stop offset="1" stop-color="#0b0c14" stop-opacity="${.2*k}"/></linearGradient></defs><rect width="${M}" height="${H}" fill="url(#lf)"/><rect width="${M}" height="${H}" fill="url(#lb)"/>`;
  /* costado derecho y cara de abajo: van de la pared (B) al frente (F) */
  const lados=(F,a,b)=>[[[F[1],B[1],B[2],F[2]],20,H,`<defs><linearGradient id="cd"><stop stop-color="${a}"/><stop offset="1" stop-color="${mezcla(a,'#000000',.5)}"/></linearGradient></defs><rect x="-.3" width="20.6" height="${H}" fill="url(#cd)"/>`,'no'],
   [[F[3],F[2],B[2],B[3]],M,20,`<defs><linearGradient id="ci" x2="0" y2="1"><stop stop-color="${b}"/><stop offset="1" stop-color="${mezcla(b,'#000000',.6)}"/></linearGradient></defs><rect y="-.3" width="${M}" height="20.6" fill="url(#ci)"/>`,'no']];
  if(v===0){const o={max:68,una:enUna(n,M-40,80)},d=(f,ex='')=>rot(n,20,10,M-40,80,f,{...o,ex}),F=ESC.fletras.l1,os=!claro(mezcla(c,'#ffffff',.25)),N=24,
    /* color oscuro: frente blanco y canto del color de la marca, para que se lea en la fachada */
    fr=os?'#e4e5ea':mezcla(c,'#101018',.06),ca=os?mezcla(c,'#ffffff',.16):mezcla(c,'#000000',.36),cb=mezcla(ca,'#000000',.62);
   return ['fletras',[...sombra((f,x,y)=>Array.from({length:7},(_,i)=>`<g transform="translate(${(x*i/6).toFixed(2)} ${(y*i/6).toFixed(2)})">${d(f)}</g>`).join('')),
    ...Array.from({length:N},(_,i)=>[entre(B,F,i/N),M,H,d(mezcla(cb,ca,Math.min(1,i/N*1.25))),'no']),
    [F,M,H,`<defs><linearGradient id="lz" gradientUnits="userSpaceOnUse" x2="${M}" y2="60"><stop stop-color="${mezcla(fr,'#ffffff',.25)}"/><stop offset=".45" stop-color="${fr}"/><stop offset="1" stop-color="${mezcla(fr,'#000000',.14)}"/></linearGradient></defs>`+d('url(#lz)'),'no']]]}
  const d2=mezcla(c,claro(c)?'#000000':'#ffffff',.3),pt=f=>Array.from({length:14},(_,i)=>Array.from({length:12},(_,j)=>`<circle cx="${4+i*7+(j%2)*3.5}" cy="${5+j*8.4}" r="${Math.max(0,2.500-i*.19).toFixed(2)}"/>`).join('')).join('').replace(/^/,`<g fill="${f}">`)+'</g>';
  if(v===1){const F=entre(B,ESC.fletras.f,.3),sp=[[12,13],[M-12,13],[12,87],[M-12,87],[M/2,9],[M/2,91]];
   return ['fletras',[...sombra(caja,.7),...lados(F,'#b9c9d0','#7f939c'),
    [F,M,H,`<rect width="${M}" height="${H}" fill="#e6e8ec"/><g transform="scale(${(M/560).toFixed(4)} 1)">`+pt(mezcla(c,'#ffffff',.68))+`<path d="M${W-128} 0H${W}V70z" fill="${c}"/><path d="M${W} 70V100H${W-78}z" fill="${d2}"/>`+firma(70,14,W-206,72,legible(c),c)+`</g>`+luz(.8)+`<path d="M0 .5H${M}" stroke="#fff" stroke-opacity=".8"/><path d="M${M-.5} 0V${H}" stroke="#dff3f7" stroke-opacity=".7"/>`+sp.map(([x,y])=>`<circle cx="${x+.5}" cy="${y+1.3}" r="3.3" fill="#14151c" opacity=".45"/><circle cx="${x}" cy="${y}" r="3" fill="#8b8f99"/><circle cx="${x-.6}" cy="${y-.7}" r="1.700" fill="#dfe1e6"/>`).join(''),'no']]]}
  {const F=ESC.fletras.f;
   return ['fletras',[...sombra(caja,1.25),...lados(F,mezcla(c,'#000000',.26),mezcla(c,'#000000',.5)),
    [F,M,H,`<rect width="${M}" height="${H}" fill="${c}"/><path d="M0 0h90L32 100H0z" fill="${d2}"/><path d="M90 0h8L40 100h-8z" fill="${tinta(c)}" opacity=".9"/><path d="M${M} 40V100H${M-84}z" fill="${d2}" opacity=".7"/>`+firma(102,14,M-150,72,tinta(c),tinta(c),c)+luz()+`<path d="M0 .5H${M}" stroke="#fff" stroke-opacity=".4"/><path d="M${M-.5} 0V${H}" stroke="#fff" stroke-opacity=".3"/>`,'no']]]}},
 rotulacion(v){const c=S.col,n=nomb(),t=tinta(c),d2=mezcla(c,claro(c)?'#000000':'#ffffff',.3);
  if(v===0){const bl=t==='#fff'?'#eceef4':t;
   return ['van',[['foto',1200,825,`<defs><clipPath id="vb"><path d="${VANB}" clip-rule="evenodd"/></clipPath></defs><g clip-path="url(#vb)"><path d="M392 90H1200V700H196C262 560 352 430 392 90z" fill="${c}"/><path d="M350 90h30C342 430 250 560 184 700h-30C222 560 312 430 350 90z" fill="${c}"/><path d="M196 700C330 470 520 455 795 512V700z" fill="${d2}" opacity=".9"/><path d="M196 700C330 494 520 474 795 526V534C520 484 336 506 214 700z" fill="${t}" opacity=".85"/><path d="M795 505C930 455 1040 420 1140 300V640H795z" fill="${d2}" opacity=".9"/><path d="M795 519C930 469 1040 434 1140 314V322C1040 442 930 477 795 527z" fill="${t}" opacity=".85"/></g>`],
    ['l',300,150,firma(66,14,212,46,bl,bl,c)+rot('809-555-0100',66,71,212,24,bl,{max:19}),'no','--k:.95'],['a',160,150,firma(8,16,144,34,bl,bl,c)+rot('809-555-0100',8,60,72,18,bl,{max:12}),'no','--k:.95'],
    ['foto',1200,825,'<path d="M948 137L954 206L963 385L960 560" fill="none" stroke="#0c0d12" stroke-width="1.600" opacity=".75"/>']]]}
  if(v===1){const cu=t==='#fff'?'#ffffff':t;
   return ['h100',[['l',313,124,`<rect width="313" height="124" fill="${c}"/><path d="M313 0V124H214z" fill="${d2}" opacity=".9"/><path d="M203 124L302 0H309L210 124z" fill="${cu}" opacity=".92"/><path d="M0 124V96L74 124z" fill="${d2}" opacity=".9"/>`+firma(18,20,204,50,t,t,c,1)+rot('809-555-0100',18,80,150,24,t,{al:'start',max:19})],
    ['a',175,124,`<rect width="175" height="124" fill="${c}"/><path d="M0 0H52L0 65z" fill="${d2}" opacity=".9"/><path d="M175 124V92L90 124z" fill="${d2}" opacity=".9"/>`+firma(14,26,147,34,t,t,c)+rot('809-555-0100',94,70,74,18,t,{max:12})]]]}
  return ['vitrina',[['v',340,218,rot(n,52,14,268,82,'#fff',{max:56})+`<path d="M0 128h340v48H0z" fill="#fff" opacity=".62"/><path d="M0 121h340v4H0zM0 179h340v4H0z" fill="${c}"/>`+rot('Visítenos',52,132,268,40,legible(c),{max:26}),'no'],['p',120,253,rot(n,16,30,88,42,'#fff',{max:19})+`<path d="M0 128h120v48H0z" fill="#fff" opacity=".62"/><path d="M0 121h120v4H0zM0 179h120v4H0z" fill="${c}"/>`,'no']],.75]},
 senalizacion(v){const n=nomb(),c=S.col,pie=(x,y,w,f)=>rot(n,x,y,w,18,f,{max:13});
  if(v===0)return ['salida',[['s',366,151,`<rect width="366" height="151" rx="2" fill="#0b8a4a"/><rect x="7" y="7" width="352" height="137" rx="4" fill="none" stroke="#fff" stroke-width="3"/><g fill="#fff"><path d="M26 32h54v90H26z"/><path d="M100 68h40V48l36 29-36 29V86h-40z"/></g><path d="M35 41h36v81H35z" fill="#0b8a4a"/><circle cx="64" cy="82" r="3" fill="#fff"/>`+rot('SALIDA',188,30,160,66,'#fff',{max:40})+pie(188,106,160,'#fff')]]];
  if(v===5){const t=tinta(c),tc=legible(c),d2=mezcla(c,claro(c)?'#000000':'#ffffff',.3),F=['M0 6V-6M-5-1L0-6 5-1','M-6 0H6M1-5L6 0 1 5','M6 0H-6M-1-5L-6 0-1 5'],
    fila=(y,i,l)=>`<rect x="12" y="${y}" width="24" height="24" rx="3" fill="${c}"/><path transform="translate(24 ${y+12})" d="${F[i]}" fill="none" stroke="${t}" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>`+rot(l,43,y,68,24,'#1d2340',{al:'start',max:10.5,una:true})+`<path d="M12 ${y+32}h96" stroke="#c3c8d8" stroke-width=".8"/>`;
   return ['totem',[['p',120,290,`<rect x="-1" y="-1" width="122" height="97" fill="${c}"/><path d="M121-1V96H78z" fill="${d2}" opacity=".85"/><path d="M-1 96H121V101H-1z" fill="${d2}"/>`+firma(10,20,100,34,t,t,c)+rot('Bienvenidos',12,64,96,16,t,{max:10})
    +fila(116,0,'Entrada')+fila(156,1,'Recepción')+fila(196,2,'Estacionamiento')+`<path d="M-1 291V250L121 268V291z" fill="${c}"/><path d="M-1 291V276L60 291z" fill="${d2}"/>`]]]}
  if(v===4)return ['oficina',[['s',360,132,`<path d="M0 0h90v132H0z" fill="${c}"/><path d="M30 66h30M48 50l16 16-16 16" fill="none" stroke="${tinta(c)}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`+rot('RECEPCIÓN',106,18,240,58,'#1a1440',{max:36})+pie(106,86,240,'#59618a')]]];
  const I=[,'<rect width="208" height="264" fill="#ffd21f"/><path d="M104 26l76 130H28z" fill="#151515" stroke="#151515" stroke-width="12" stroke-linejoin="round"/><path d="M104 44l59 102H45z" fill="#ffd21f"/><path d="M97 76h14l-3 40h-8z" fill="#151515"/><circle cx="104" cy="130" r="7" fill="#151515"/>'+rot('PISO MOJADO',14,176,180,52,'#151515',{max:27})+pie(14,234,180,'#151515'),
   '<circle cx="104" cy="92" r="68" fill="#0b5fb0"/><g fill="#fff"><path d="M60 90a44 42 0 0 1 88 0v6H60z"/><rect x="50" y="96" width="108" height="10" rx="5"/><path d="M70 110h68v10a34 32 0 0 1-68 0z"/></g><path d="M96 48h16v32H96z" fill="#0b5fb0" opacity=".35"/>'+rot('USE CASCO',14,176,180,52,'#0b5fb0',{max:27})+pie(14,234,180,'#1a1440'),
   '<g fill="#151515"><rect x="52" y="92" width="78" height="14"/><rect x="134" y="92" width="8" height="14"/><rect x="146" y="92" width="6" height="14"/></g><path d="M138 84c0-14-14-10-12-24M150 84c0-18-14-14-12-32" fill="none" stroke="#151515" stroke-width="5" stroke-linecap="round"/><circle cx="104" cy="92" r="61" fill="none" stroke="#d2122e" stroke-width="15"/><path d="M61 49l86 86" stroke="#d2122e" stroke-width="15"/>'+rot('NO FUMAR',14,176,180,52,'#d2122e',{max:27})+pie(14,234,180,'#1a1440')];
  return ['obra',[['s',208,264,I[v]]]]},
 placas(){const f=S.fondo,sin=f===OPC.fondo[0]||f==='Blanco',E=[S.esq,S.mon];S.esq='';S.mon=OPC.mon[0];let g=placa(0,0,36,24).replace(/^<rect[^>]*>/,'').replace(/<circle[^>]*>/g,'');[S.esq,S.mon]=E;if(sin)g=g.replace(/^<rect[^>]*>/,'');if(S.tipo==='mvv'){const i=g.search(/<image|<g font-family/);g=g.slice(0,i)+`<g transform="translate(-1.62 1.7) scale(1.09)">${g.slice(i)}</g>`}
  return [f===OPC.fondo[0]?'acrt':'acr',[['p',36,24,`<clipPath id="se"><path d="${SEPA}" clip-rule="evenodd"/></clipPath><g clip-path="url(#se)">${g}</g>`]],sin?.5:.9]}
};
/* Muestra la escena; si ya estaba, solo cambia el arte */
const ajusta=()=>document.querySelectorAll('.mk .es').forEach(e=>{const w=e.parentNode.clientWidth;if(w)e.style.transform=`scale(${w/1200})`});
function escena(k){const el=$('dm-'+k),[e,L,b]=DEMO[k](VM[k]);let x=el.firstElementChild;
 if(!x||x.dataset.e!==e){el.innerHTML=`<div class="es" data-e="${e}"><img src="mk-${e}.webp" alt="" decoding="async"><div class="ar"></div>${b?`<img class="br" style="--o:${b}" src="mk-${e==='acrt'?'acr':e}-b.webp" alt="" decoding="async">`:''}</div>`;x=el.firstElementChild;const i=x.firstElementChild,f=()=>x.classList.add('ya');i.complete&&i.naturalWidth?f():i.onload=i.onerror=f}
 x.querySelector('.ar').innerHTML=L.map(l=>capa(e,l)).join('');ajusta()}
new ResizeObserver(ajusta).observe(document.querySelector('.pan')||document.body);
const OPD={impresion:['papelería corporativa','brochure','banderola','valla de obra','carpeta de presentación','flyer'],letreros:['letras corpóreas 3D','letrero en acrílico','letrero en ACM'],rotulacion:['rotulación de furgoneta','rotulación de camión','rotulación de vitrina'],senalizacion:['señal de evacuación','señal de advertencia','señal de obligación','señal de prohibición','señal de oficina','tótem exterior'],placas:['placa acrílica a full color','placa acrílica transparente','placa acrílica con fondo blanco']},NS={impresion:'impresión',letreros:'letreros',rotulacion:'rotulación',senalizacion:'señalización',placas:'placas acrílicas'};
/* El nombre y el color acompañan al visitante a la página de cada servicio */
const recuerda=()=>{try{sessionStorage.setItem('icg-marca',JSON.stringify([$('emp').value,S.col]))}catch{}};
function demos(){recuerda();for(const k in DEMO)if(VM[k]>=0)$('dm-'+k).setAttribute('aria-label',`Ejemplo de ${OPD[k][VM[k]]} con el nombre de ${nomb()}`);const e=$('emp').value.trim();if(document.activeElement!==$('mn')&&$('mn').value!==$('emp').value)$('mn').value=$('emp').value;$('mc').value=S.col;const pf=[4,0,1].indexOf(OPC.fondo.indexOf(S.fondo));VM.placas=pf;for(let j=0;j<3;j++)$('dm-placas-'+j).checked=!FT.placas&&j===pf;
 for(const k in DEMO){$('ft-'+k).hidden=!FT[k];$('dm-'+k).toggleAttribute('hidden',!!FT[k]);if(FT[k])$(`dm-${k}-f`).checked=true;else if(k!=='placas')$(`dm-${k}-${VM[k]}`).checked=true;if(!FT[k]&&cerca&&k===SV&&(k!=='placas'||valida()))escena(k);$('cta-'+k).href=WA+encodeURIComponent(`Hola, ICG Creatividad. Quiero una cotización de ${NS[k]}${!FT[k]&&VM[k]>=0?` (por ejemplo: ${OPD[k][VM[k]]})`:''}.${completar(e)}`)}}
document.querySelectorAll('.demo input').forEach(r=>r.addEventListener('change',()=>{const k=r.name.slice(3);FT[k]=r.value==='-1'?1:0;if(FT[k])return demos();if(k==='placas'){S.fondo=OPC.fondo[[4,0,1][+r.value]];chips('fondos','fondo',OPC.fondo,S.fondo);todo()}else{VM[k]=+r.value;demos()}}));
const verMarca=()=>{for(const k in FT)FT[k]=0};
const pestana=k=>{SV=k;document.querySelectorAll('.tabs button').forEach(b=>{const s=b.dataset.t===k;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1;$('pn-'+b.dataset.t).hidden=!s});demos();ajusta()};
document.querySelector('.tabs')?.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pestana(b.dataset.t)});
document.querySelector('.tabs')?.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const L=[...e.currentTarget.children],b=L[(L.findIndex(x=>x.dataset.t===SV)+d+L.length)%L.length];pestana(b.dataset.t);b.focus()});
new IntersectionObserver((L,o)=>{if(L.some(e=>e.isIntersecting)){o.disconnect();cerca=true;demos()}},{rootMargin:'300px 0px'}).observe($('marca'));
$('mn').addEventListener('input',e=>{verMarca();$('emp').value=e.target.value;todo()});
$('mc').addEventListener('input',e=>{verMarca();S.col=e.target.value;$('col').value=S.col;todo()});
/* ---------- Vea su placa en su pared ----------
   M guarda posiciones como fracción de la foto: así sirven con cualquier tamaño de pantalla.
   k = ancho de una pulgada, en anchos de foto; e = desplazamiento de cada esquina, en tamaños de placa. */
const base=()=>({x:.5,y:.4,k:0,e:[[0,0],[0,0],[0,0],[0,0]],l:[[.8,.3],[.8,.8]],real:false});
let M=base(), modo='mover';
const caja2=()=>{const f=$('m-foto');return[f.clientWidth,f.clientHeight]};
const esquinas=()=>{const [W]=caja2(),H=caja2()[1],w=S.an*M.k*W,h=S.al*M.k*W,x=M.x*W,y=M.y*H;return[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([a,b],i)=>[x+(a+M.e[i][0])*w,y+(b+M.e[i][1])*h])};
const convexa=q=>q.every((p,i)=>{const a=q[(i+1)%4],b=q[(i+2)%4];return(a[0]-p[0])*(b[1]-a[1])-(a[1]-p[1])*(b[0]-a[0])>40});
/* Transformación que lleva un rectángulo de w x h a cuatro esquinas */
function matriz(w,h,[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]){const sx=x0-x1+x2-x3,sy=y0-y1+y2-y3,dx1=x1-x2,dx2=x3-x2,dy1=y1-y2,dy2=y3-y2,d=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/d,i=(dx1*sy-sx*dy1)/d;
 return `matrix3d(${[(x1-x0+g*x1)/w,(y1-y0+g*y1)/w,0,g/w,(x3-x0+i*x3)/h,(y3-y0+i*y3)/h,0,i/h,0,0,1,0,x0,y0,0,1].map(n=>n.toFixed(9)).join()})`}
function muro(){
 $('m-vacio').hidden=!!foto;$('m-foto').hidden=!foto;if(!foto)return;
 const [W,H]=caja2();if(!W)return;
 if(!M.k)M.k=Math.min(.4/S.an,.45*H/W/S.al);
 const q=esquinas(),w=Math.max(40,S.an*M.k*W),h=w*S.al/S.an,p=$('m-placa');
 p.style.width=w+'px';p.style.height=h+'px';p.style.transform=matriz(w,h,q);p.setAttribute('aria-label',`Placa de ${num(S.an)} por ${num(S.al)} pulgadas. Use las flechas para moverla`);
 $('m-svg').setAttribute('viewBox',`0 0 ${S.an} ${S.al}`);$('m-svg').innerHTML=placa(0,0,S.an,S.al);
 const pts=modo==='persp'?q:modo==='medir'?M.l.map(([a,b])=>[a*W,b*H]):[], B=$('m-pts');
 if(B.children.length!==pts.length)B.innerHTML=pts.map((_,i)=>`<button type="button" data-p="${i}" aria-label="${modo==='persp'?'Esquina':'Extremo'} ${i+1}. Use las flechas para moverlo"></button>`).join('');
 pts.forEach(([a,b],i)=>{B.children[i].style.left=a+'px';B.children[i].style.top=b+'px'});
 $('m-lin').style.display=modo==='medir'?'':'none';
 if(modo==='medir')for(const i of['m-l1','m-l2'])for(const [k,v] of Object.entries({x1:pts[0][0],y1:pts[0][1],x2:pts[1][0],y2:pts[1][1]}))$(i).setAttribute(k,v);
 $('m-tam').hidden=modo!=='mover';$('m-med').hidden=modo!=='medir';$('m-esc').value=S.an*M.k*100;
 $('m-ayuda').textContent=modo==='medir'?'Lleve los dos puntos a los extremos de algo que mida bien, como una puerta (casi siempre 80" de alto), y escriba su medida.':modo==='persp'?'Lleve cada esquina hasta que la placa siga las líneas de la pared.':M.real?'La placa está a escala según su medida. Arrástrela a su lugar.':'Arrastre la placa a su lugar. El tamaño es aproximado hasta que use «Escala».'}
const escala=()=>{const v=+$('m-pul').value,[W,H]=caja2(),[a,b]=M.l,d=Math.hypot((a[0]-b[0])*W,(a[1]-b[1])*H);if(v>0&&d>4){M.k=d/W/v;M.real=true}muro()};
const lim=v=>Math.min(1,Math.max(0,v));
function mueve(i,dx,dy){const [W,H]=caja2();
 if(i===null){M.x=lim(M.x+dx/W);M.y=lim(M.y+dy/H)}
 else if(modo==='medir'){M.l[i]=[lim(M.l[i][0]+dx/W),lim(M.l[i][1]+dy/H)];return escala()}
 else{const v=M.e[i];M.e[i]=[v[0]+dx/(S.an*M.k*W),v[1]+dy/(S.al*M.k*W)];if(!convexa(esquinas()))M.e[i]=v}
 muro()}
let arr=null;
$('m-foto').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-p]'),p=e.target.closest('#m-placa');if(!b&&!p)return;arr={i:b?+b.dataset.p:null,x:e.clientX,y:e.clientY};(b||p).setPointerCapture(e.pointerId)});
$('m-foto').addEventListener('pointermove',e=>{if(!arr)return;mueve(arr.i,e.clientX-arr.x,e.clientY-arr.y);arr.x=e.clientX;arr.y=e.clientY});
for(const t of['pointerup','pointercancel'])$('m-foto').addEventListener(t,()=>{arr=null});
$('m-foto').addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;e.preventDefault();const b=e.target.closest('[data-p]'),n=e.shiftKey?10:2;mueve(b?+b.dataset.p:null,d[0]*n,d[1]*n)});
document.querySelectorAll('[name=mm]').forEach(x=>x.addEventListener('change',()=>{modo=x.value;modo==='medir'?escala():muro()}));
$('m-esc').addEventListener('input',e=>{M.k=e.target.value/100/S.an;M.real=false;muro()});
$('m-pul').addEventListener('input',escala);
$('m-cero').addEventListener('click',()=>{M=base();modo='mover';$('mm-0').checked=true;muro()});
$('m-otra').addEventListener('click',()=>$('foto').click());
$('foto').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const u=URL.createObjectURL(f),im=$('m-img'),prueba=new Image();
 prueba.onload=()=>{if(foto)URL.revokeObjectURL(foto);foto=u;im.onload=()=>{M=base();modo='mover';$('mm-0').checked=true;$('m-err').textContent='';todo()};im.src=u;$('m-foto').hidden=false;$('m-vacio').hidden=true};
 prueba.onerror=()=>{URL.revokeObjectURL(u);const a='No se pudo leer esa foto. Use JPG o PNG.';$('m-err').textContent=a;$('m-ayuda').textContent=a};prueba.src=u});
$('irfoto').addEventListener('click',()=>{S.vis='foto';$('v-foto').checked=true;dibujar();document.querySelector('.vista').scrollIntoView({block:'start'});if(!foto)$('foto').click()});
const roMuro=new ResizeObserver(()=>{if(S.vis==='foto'&&foto)muro()});roMuro.observe($('m-foto'));

/* ---------- Descargar la vista como imagen ----------
   El dibujo se convierte en imagen con sus letras incluidas (fuentes-placa.js, que se carga solo al pedirla). */
const trae=()=>window.FUENTES_PLACA?Promise.resolve():new Promise((ok,no)=>{const c=document.createElement('script');c.src='fuentes-placa.js';c.onload=ok;c.onerror=no;document.head.append(c)});
const carga=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});
const enDatos=async u=>{const b=await(await fetch(u)).blob();return new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result);r.readAsDataURL(b)})};
async function aImagen(caja,dibujo,w,h){let d=dibujo;if(logo){const L=await enDatos(logo);d=d.split(logo).join(L)}
 const t=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${caja}" width="${w}" height="${h}"><style>${window.FUENTES_PLACA}</style>${d}</svg>`,u=URL.createObjectURL(new Blob([t],{type:'image/svg+xml'}));
 try{const i=await carga(u);await new Promise(r=>setTimeout(r,250));const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,w,h);return c}finally{URL.revokeObjectURL(u)}}
/* Coloca la placa sobre la foto con la misma perspectiva que se ve en pantalla */
function calca(x,p,q){const w=p.width,h=p.height,[a,b,,g,c,d,,i,,,,,e,f]=matriz(w,h,q).slice(9,-1).split(',').map(Number);
 const A=d-f*i,B=e*i-c,C=c*f-e*d,E=f*g-b,F=a-e*g,G=e*b-a*f,H=b*i-d*g,I=c*g-a*i,J=a*d-c*b;
 const X=q.map(v=>v[0]),Y=q.map(v=>v[1]),x0=Math.max(0,Math.floor(Math.min(...X))),y0=Math.max(0,Math.floor(Math.min(...Y))),x1=Math.min(x.canvas.width,Math.ceil(Math.max(...X))),y1=Math.min(x.canvas.height,Math.ceil(Math.max(...Y)));if(x1<=x0||y1<=y0)return;
 const s=p.getContext('2d').getImageData(0,0,w,h).data,D=x.getImageData(x0,y0,x1-x0,y1-y0),o=D.data;let k=0;
 for(let v=y0;v<y1;v++)for(let u=x0;u<x1;u++,k+=4){const z=H*(u+.5)+I*(v+.5)+J,m=(A*(u+.5)+B*(v+.5)+C)/z-.5,n=(E*(u+.5)+F*(v+.5)+G)/z-.5;if(m<0||n<0||m>w-2||n>h-2)continue;
  const m0=m|0,n0=n|0,r=m-m0,t=n-n0,l=(n0*w+m0)*4,P=[(1-r)*(1-t),r*(1-t),(1-r)*t,r*t],Q=[l,l+4,l+w*4,l+w*4+4];let al=0,R=0,V=0,Z=0;
  for(let j=0;j<4;j++){const y=P[j]*s[Q[j]+3]/255;al+=y;R+=y*s[Q[j]];V+=y*s[Q[j]+1];Z+=y*s[Q[j]+2]}
  o[k]=R+o[k]*(1-al);o[k+1]=V+o[k+1]*(1-al);o[k+2]=Z+o[k+2]*(1-al)}
 x.putImageData(D,x0,y0)}
$('baja').addEventListener('click',async()=>{const b=$('baja'),av=$('baja-n');if(!valida()){irPaso(0);return $('an').focus()}b.disabled=true;av.textContent='Preparando la imagen…';
 try{await trae();const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true}),pared=S.vis==='foto'&&foto;let W=1800,H;
  if(pared){const im=$('m-img'),k=Math.min(1,2200/im.naturalWidth);W=Math.round(im.naturalWidth*k);H=Math.round(im.naturalHeight*k);c.width=W;c.height=H+Math.round(W*.07);x.drawImage(im,0,0,W,H);
   const [w0]=caja2(),q=esquinas().map(p=>p.map(v=>v*W/w0)),an=Math.max(300,Math.min(2200,Math.round(Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1])*1.2)));/* margen alrededor para que la sombra también quede en la imagen */
   const g=Math.min(S.an,S.al)*.3,aw=S.an+2*g,ah=S.al+2*g,m=matriz(S.an,S.al,q).slice(9,-1).split(',').map(Number),pt=(u,v)=>{const z=m[3]*u+m[7]*v+1;return[(m[0]*u+m[4]*v+m[12])/z,(m[1]*u+m[5]*v+m[13])/z]};
   calca(x,await aImagen(`${-g} ${-g} ${aw} ${ah}`,placa(0,0,S.an,S.al),Math.round(an*aw/S.an),Math.round(an*ah/S.an)),[pt(-g,-g),pt(S.an+g,-g),pt(S.an+g,S.al+g),pt(-g,S.al+g)])}
  else{const v=$('esc').getAttribute('viewBox');H=Math.round(W*v.split(' ')[3]/v.split(' ')[2]);c.width=W;c.height=H+Math.round(W*.07);x.drawImage(await aImagen(v,$('esc').innerHTML,W,H),0,0)}
  const f=c.height-H;x.fillStyle='#070a24';x.fillRect(0,H,W,f);x.fillStyle='#fdbd12';x.fillRect(0,H,W,f*.06);x.textBaseline='middle';x.font=`800 ${f*.3}px Montserrat,sans-serif`;x.fillText($('med').textContent,f*.4,H+f*.54);
  x.fillStyle='#eef1ff';x.textAlign='right';x.font=`500 ${f*.27}px Barlow,sans-serif`;x.fillText('Vista de referencia · ICG Impresión & Creatividad · 809-933-8888',W-f*.4,H+f*.54);
  const B=await new Promise((ok,no)=>c.toBlob(r=>r?ok(r):no(),'image/jpeg',.92)),u=URL.createObjectURL(B),a=document.createElement('a');a.href=u;a.download=S.vis==='conj'?'proyecto-de-placas.jpg':`placa-${num(S.an)}x${num(S.al)}.jpg`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);
  bajada=true;todo();av.textContent='Imagen descargada. Puede adjuntarla en el chat.'}
 catch{av.textContent='No se pudo crear la imagen. Haga una captura de esta vista.'}b.disabled=false});

/* ---------- Copiar y contacto ---------- */
async function copiar(b,t){let ok=true;try{await navigator.clipboard.writeText(t)}catch{ok=false}const a='Copiar la solicitud';b.textContent=ok?'Solicitud copiada':'No se pudo copiar. Use «Solicitar cotización»';setTimeout(()=>b.textContent=a,2600)}
$('cop1').addEventListener('click',e=>{if(!falta())copiar(e.target,mensaje())});

const menu=a=>{$('nav').classList.toggle('ab',a);$('menu').setAttribute('aria-expanded',$('nav').classList.contains('ab'))};
$('menu').addEventListener('click',()=>menu());$('nav').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});document.addEventListener('click',e=>{const d=document.querySelector('.subm');if(d.open&&!d.contains(e.target))d.open=false});document.addEventListener('keydown',e=>{const d=document.querySelector('.subm');if(e.key==='Escape'&&d.open){d.open=false;d.firstElementChild.focus()}});

/* ---------- Arranque; conserva lo escrito si el sitio se actualiza ---------- */
const CAMPOS=['lug','emp','nom'];
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,c:CAMPOS.map(i=>$(i).value)}));
try{const m=JSON.parse(sessionStorage.getItem('icg-marca'));if(m){$('emp').value=$('mn').value=m[0]||'';if(/^#[0-9a-f]{6}$/i.test(m[1]))S.col=m[1]}}catch{}
const inicio=d=>{try{const g=JSON.parse(sessionStorage.getItem('icg-placa')),I=g?.items?.filter(p=>TIPOS[p.tipo]&&p.txt?.mvv?.length===4&&p.inc?.length===3);if(I?.length&&!d?.S){S.items=I;S.sel=Math.min(g.sel||0,I.length-1)}}catch{}if(d?.S){S={...S,...d.S};S.items=(S.items||[]).filter(p=>p.txt)}if(!S.items.length)S.items=[pieza()];S.sel=Math.min(S.sel||0,S.items.length-1);abre(S.sel);d?.c?.forEach((v,i)=>$(CAMPOS[i]).value=v);pintar();pestana(SV)};
if(hot?.ready)hot.ready(inicio);else inicio(hot?.data);
document.fonts?.ready.then(todo);historia();{const h=location.hash.slice(1);if(enD){addEventListener('hashchange',()=>location.reload());verLogo();irPaso(0);if(h==='proyecto'){$('juego').click();irPaso(3)}else if(TIPOS[h]&&S.tipo!==h){S.tipo=h;[S.an,S.al]=TIPOS[h].m;pintar();irPaso(1)}else if(TIPOS[h])irPaso(1)}}
}
