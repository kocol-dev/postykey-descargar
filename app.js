// Página para descargar POSTYKEY (mockup aprobado el 29 de diciembre de 2026).
// Se publica en el repositorio público kocol-dev/postykey-descargar con GitHub Pages.
// Los estilos, los colores y el tono son los de la página de la cuenta (web/cuenta).
{
const $=i=>document.getElementById(i), pag=$('pag');
const ic={ok:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'};
let t0; const avisa=t=>{$('av').textContent=t;$('av').classList.add('v1');clearTimeout(t0);t0=setTimeout(()=>$('av').classList.remove('v1'),2600)};

/* Lo que cambia: dónde está el instalador, esta página y la del iPhone */
const REPO = "kocol-dev/postykey-versiones";
const ESTA = "https://kocol-dev.github.io/postykey-descargar/";
const DEL_IPHONE = "https://kocol-dev.github.io/postykey-iphone/";
// Siempre baja la última versión: npm run publicar sube el instalador también con este nombre fijo.
let instalador = `https://github.com/${REPO}/releases/latest/download/POSTYKEY-instalador.exe`;
let peso = "";

/* Tarjeta según quién abre */
function equipo() {
  const ua = navigator.userAgent;
  if (/iPhone|iPod/.test(ua)) return "iphone";
  // El iPad se presenta como Mac, pero tiene pantalla táctil.
  if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "ipad";
  if (/Android/.test(ua)) return "celular";
  if (/Macintosh/.test(ua)) return "mac";
  if (/Windows/.test(ua)) return "windows";
  return "otro";
}
const marca='<div class="marca"><i></i>POSTYKEY</div>';
const wa="https://wa.me/?text="+encodeURIComponent("Para instalar POSTYKEY, abre este enlace en un computador con Windows: "+ESTA);
const enviar=`<div class="bs"><a class="b pr" href="${wa}" target="_blank" rel="noopener">Enviármelo por WhatsApp</a><button class="b" data-a="cop">Copiar el enlace</button></div>`;
const alla=`<h1 tabindex="-1">Ábrelo en tu computador</h1><p>POSTYKEY se instala en un computador con Windows. Mándate este enlace y ábrelo allá.</p>${enviar}`;
const conCuenta=n=>`<p class="extra">¿Ya tienes cuenta? <a href="${DEL_IPHONE}">Usa POSTYKEY en este ${n}</a></p>`;
const T={
 lista:()=>`${marca}<h1 tabindex="-1">Ya está bajando</h1><p>Busca POSTYKEY-instalador.exe en tu carpeta Descargas. Esto es lo que sigue.</p><div class="ok">${ic.ok}Paso 1 listo, te faltan 4</div><div class="bs"><button class="b pr" data-a="sigue">Ir al paso 2</button><a class="b" href="${instalador}">No empezó, bajar otra vez</a></div>`,
 iphone:()=>marca+alla+conCuenta("iPhone"),
 ipad:()=>marca+alla+conCuenta("iPad"),
 celular:()=>marca+alla,
 mac:()=>`${marca}<h1 tabindex="-1">Todavía no hay versión para Mac</h1><p>POSTYKEY funciona en Windows 10 y 11. Si tienes un computador con Windows, abre este enlace allá.</p>${enviar}`,
 otro:()=>marca+alla};
const pinta=k=>{const c=$('tarj');c.innerHTML=T[k]();c.style.animation='none';c.getBoundingClientRect();c.style.animation=''};
async function copiar(){
 try{await navigator.clipboard.writeText(ESTA);avisa('Enlace copiado')}
 catch{avisa('Copia la dirección de la barra de arriba')}
}
$('tarj').addEventListener('click',e=>{
 // La descarga la hace el enlace. La tarjeta cambia un momento después, para no cortarla.
 if(e.target.closest('#bajar'))setTimeout(()=>{pinta('lista');$('tarj').querySelector('h1').focus({preventScroll:true});ir(0,true)},500);
 const a=e.target.closest('[data-a]')?.dataset.a;
 if(a=='sigue'){ir(1);if(pag.clientWidth>860)$('pasos').scrollIntoView()}
 if(a=='cop')copiar()});

/* La versión y el peso salen de GitHub. Si no contesta, la página funciona igual sin esos datos. */
async function ultima(){
 try{
  const r=await fetch(`https://api.github.com/repos/${REPO}/releases/latest`,{headers:{Accept:"application/vnd.github+json"}});
  if(!r.ok)return;
  const d=await r.json(),v=/^v?(\d+\.\d+\.\d+)$/.exec(d.tag_name)?.[1],
   exe=d.assets.find(a=>a.name=="POSTYKEY-instalador.exe")||d.assets.find(a=>/^POSTYKEY_[\d.]+_x64-setup\.exe$/.test(a.name));
  if(!v||!exe||!exe.browser_download_url.startsWith(`https://github.com/${REPO}/releases/download/`))return;
  instalador=exe.browser_download_url;peso=Math.round(exe.size/1048576)+" MB";
  if($('bajar'))$('bajar').href=instalador;
  if($('meta'))$('meta').textContent=`Versión ${v}, ${peso}. Windows 10 y 11.`;
  if(k<2&&!sub)dib();
 }catch{/* sin internet o GitHub ocupado: queda el enlace fijo */}
}

/* Escritorio */
$('hoy').innerHTML=[['am','Reunión de equipo','9:00'],['la','Preparar la presentación','10:30'],['ro','Almuerzo con mamá','12:30']].map(([c,t,h])=>`<div style="background:var(--${c});color:var(--${c}t)">${t}<small>${h}</small></div>`).join('');
$('notas').innerHTML=[['la','Preparar la presentación','30 min',44],['ro','Almuerzo con mamá','2 h 30',110],['me','Pagar el internet','Hoy',176]].map(([c,t,h,y],i)=>`<div class="nota" style="top:${y}px;background:var(--${c});color:var(--${c}t);animation-delay:${.35+i*.13}s"><button aria-label="Marcar ${t} como hecha"></button><span>${t}</span><time>${h}</time></div>`).join('');
for(const n of document.querySelectorAll('.nota')){let x=0,y=0,s;
 n.querySelector('button').onclick=()=>{if(n.classList.toggle('h')){const p=$('posty');p.classList.remove('s');p.getBoundingClientRect();p.classList.add('s')}};
 n.onpointerdown=e=>{if(e.target.tagName=='BUTTON'||pag.clientWidth<=560)return;s=[e.clientX-x,e.clientY-y];n.setPointerCapture(e.pointerId);n.classList.add('mv')};
 n.onpointermove=e=>{if(!s)return;x=e.clientX-s[0];y=e.clientY-s[1];n.style.translate=x+'px '+y+'px'};
 n.onpointerup=n.onpointercancel=()=>{s=0;n.classList.remove('mv')}}
$('on1').innerHTML=[.4,.7,1,.55,.85,.35,.95,.6,.8,.45,.7,.3].map((h,i)=>`<i style="height:${h*100}%;--i:${i}"></i>`).join('');

/* Pasos */
const arch=s=>`<span class="arch"><i></i><span><b>POSTYKEY-instalador.exe</b><small>${s}</small></span></span>`;
const P=[
 {t:'Descarga el instalador',d:'Toca «Descargar para Windows». El archivo queda en tu carpeta Descargas.',p:'Lo ves arriba, a la derecha del navegador.',
  h:()=>`<div class="v"><header><u>Descargar POSTYKEY</u></header><div class="baja">${arch(peso)}<div class="pg"></div></div><div class="gris"><i style="width:60%"></i><i style="width:85%"></i><i style="width:45%"></i></div></div>`},
 {t:'Abre el archivo',d:'En Descargas, dale doble clic a POSTYKEY-instalador.exe.',p:'Toca el archivo del dibujo.',
  h:()=>`<div class="v"><header>Descargas</header><button class="fila" data-s="1">${arch(peso?'Aplicación, '+peso:'Aplicación')}</button><div class="gris"><i style="width:70%"></i><i style="width:52%"></i><i style="width:64%"></i></div></div><svg class="cur" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3v16l4.5-4 3 6.5 2.8-1.300-3-6.200H19z" fill="#14181a" stroke="#fff" stroke-width="1.5"/></svg>`},
 {t:'Dile a Windows que sí confías',d:'Si sale «Windows protegió su PC», toca «Más información» y luego «Ejecutar de todas formas».',p:'Toca «Más información» en el dibujo.',
  h:s=>`<div class="win"><h3>Windows protegió su PC</h3><p>Microsoft Defender SmartScreen impidió el inicio de una aplicación no reconocida. Ejecutarla podría poner en riesgo su PC.</p>${s?'<p>Aplicación: POSTYKEY-instalador.exe<br>Editor: desconocido</p>':'<button class="mas late" data-s="0">Más información</button>'}<footer>${s?'<button class="late" data-s="1">Ejecutar de todas formas</button>':''}<button data-no>No ejecutar</button></footer></div>`},
 {t:'Sigue el instalador',d:'Toca Siguiente hasta Terminar. No te pide la clave de administrador.',p:'Toca los botones de la ventana.',
  h:s=>`<div class="v"><header>Instalación de POSTYKEY</header>${[['Bienvenido','Este programa instalará POSTYKEY en tu computador.','Siguiente'],['Instalando','Un momento, ya casi queda.',''],['Listo, quedó instalada','Deja marcado «Ejecutar POSTYKEY» para abrirla de una vez.','Terminar']].map((x,i)=>i==s?`<div class="ins"><h3>${x[0]}</h3><p>${x[1]}</p>${i==1?'<div class="pg" style="margin-top:26px;height:10px"></div>':''}</div><footer>${x[2]?`<button data-s="${i==2?1:0}">${x[2]}</button>`:'<span style="min-height:40px"></span>'}</footer>`:'').join('')}</div>`},
 {t:'Crea tu cuenta',d:'Pon tu nombre, tu correo y una contraseña de mínimo 10 caracteres. Te llega un código de 6 números. Si ya tienes cuenta, solo entra.',p:'Con el código, ya estás adentro.',
  h:()=>`<div class="cta">${marca}<h3>Confirma tu correo</h3><p>Te enviamos un código a camila@ejemplo.com</p><div class="cod">${[4,0,7,2,9,1].map((n,i)=>`<i><span style="--i:${i}">${n}</span></i>`).join('')}</div><button class="b pr" style="width:100%" data-fin>Confirmar</button></div>`}];
let k=0,sub=0,tm;
$('ol').innerHTML=P.map((p,i)=>`<li class="p"><button data-i="${i}"><span class="n">${i+1}</span><span><b>${p.t}</b><small>${p.d}</small></span></button></li>`).join('');
const lis=[...$('ol').children];
const dib=()=>{clearTimeout(tm);$('cua').innerHTML=P[k].h(sub);if(k==3&&sub==1)tm=setTimeout(()=>{sub=2;dib()},3000)};
const acom=()=>{const a=pag.clientWidth<=860,d=a?lis[k]:$('lado');if($('lam').parentNode!=d)d.append($('lam'))};
function ir(n,soloMarca){k=n;sub=0;lis.forEach((l,i)=>{l.className='p'+(i==n?' on':i<n?' ya':'');l.firstChild.setAttribute('aria-current',i==n?'step':'false');l.querySelector('.n').innerHTML=i<n?ic.ok:i+1});
 acom();dib();$('pista').textContent=P[n].p;$('ant').disabled=!n;$('ant').style.opacity=n?1:.4;$('sgt').textContent=n==4?'Volver al inicio':'Siguiente';
 if(!soloMarca&&pag.clientWidth<=860)lis[n].scrollIntoView({block:'start'})}
$('ol').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)ir(+b.dataset.i)});
$('ant').onclick=()=>k&&ir(k-1);$('sgt').onclick=()=>ir(k==4?0:k+1);
$('cua').addEventListener('click',e=>{const b=e.target.closest('[data-s]');
 if(b){if(b.dataset.s=='1')ir(k+1);else{sub++;dib();if(k==2)$('pista').textContent='Ahora sí, «Ejecutar de todas formas».'}}
 else if(e.target.closest('[data-no]'))avisa('Con «No ejecutar» se cierra y no se instala nada');
 else if(e.target.closest('[data-fin]'))avisa('Listo, así llegas a Mi Día')});
ir(0,true);

const roPag=new ResizeObserver(()=>requestAnimationFrame(acom));roPag.observe(pag);
const quien=equipo();if(quien!="windows")pinta(quien);
ultima();
}
