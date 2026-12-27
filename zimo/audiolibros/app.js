// Audiolibros de destilación — audio + texto al mismo tiempo. Sin fotos de páginas.
(function(){
const LIBROS={
 ofertas:{nombre:"Ofertas de $100M",texto:"texto-ofertas.js",variable:"__TEXTO_OFERTAS",carpeta:"ofertas",partes:[
  "Qué es una oferta Grand Slam, su matemática y la multitud hambrienta","Cobra lo que vale: precio, valor y los dos ciclos","La llamada del padre y la prueba de los 158 gimnasios","Pp. 63–70 · Parte III: la Ecuación del Valor","Pp. 71–75 · Los impulsores de la ecuación","Pp. 76–84 · Esfuerzo, combinación y proceso de pensamiento","Pp. 88–94 · Creación de la oferta I: problemas y soluciones","Pp. 95–101 · Recorta y agrupa","Pp. 102–107 · El recorte y el producto final","Pp. 109–119 · Parte IV: mejora tu oferta","Pp. 121–130 · Escasez y urgencia","Pp. 131–133 · Cierre de urgencia","Pp. 135–144 · Bonificaciones y garantías (inicio)","Pp. 145–154 · Garantías: tipos y apilado","Pp. 155–164 · Nombre M-Á-G-I-C-A","Pp. 165–176 · Ejecución y cierre"]},
 money:{nombre:"Money Models · Modelos de Dinero de $100M",texto:"texto-money.js",variable:"__TEXTO_MONEY",carpeta:"money",partes:window.__MONEY_PARTES||[]}
};
let libro="ofertas", parte=0, cargado={};
const $=id=>document.getElementById(id);
function cargarScript(src){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s);});}
async function mostrarTexto(){
  const L=LIBROS[libro];
  if(!window[L.variable]){ $("al-texto").innerHTML="<p>Cargando destilación…</p>"; await cargarScript("audiolibros/"+L.texto); }
  $("al-texto").innerHTML=window[L.variable];
  $("al-texto").scrollTop=0;
}
function pintar(){
  document.querySelectorAll("[data-libro]").forEach(b=>b.classList.toggle("on",b.dataset.libro===libro));
  $("al-ahora").textContent="Estás en: "+LIBROS[libro].nombre;
  const lista=$("al-lista"); lista.innerHTML="";
  LIBROS[libro].partes.forEach((t,i)=>{
    const li=document.createElement("li"); li.className=i===parte?"activa":"";
    li.innerHTML="<span class='num'>"+(i+1)+"</span><span>"+t+"</span>";
    li.onclick=()=>reproducir(i); lista.appendChild(li);
  });
}
async function reproducir(i){
  parte=i; pintar();
  const L=LIBROS[libro], clave=libro+i;
  $("al-estado").textContent="Cargando parte "+(i+1)+" de "+L.nombre+"…";
  if(!cargado[clave]){
    window.__AUDIO_B64=null;
    await cargarScript("audiolibros/"+L.carpeta+"/parte"+String(i+1).padStart(2,"0")+".js");
    const bin=atob(window.__AUDIO_B64), bytes=new Uint8Array(bin.length);
    for(let k=0;k<bin.length;k++)bytes[k]=bin.charCodeAt(k);
    cargado[clave]=URL.createObjectURL(new Blob([bytes],{type:"audio/mpeg"}));
  }
  const a=$("al-audio"); a.src=cargado[clave]; await a.play();
  $("al-estado").textContent="▶ "+L.nombre+" · Parte "+(i+1)+": "+L.partes[i];
}
window.__iniciarAudiolibros=function(){
  document.querySelectorAll("[data-libro]").forEach(b=>b.onclick=async()=>{libro=b.dataset.libro;parte=0;pintar();await mostrarTexto();});
  document.querySelectorAll("[data-al-tab]").forEach(b=>b.onclick=()=>{
    document.querySelectorAll("[data-al-tab]").forEach(x=>x.classList.toggle("on",x===b));
    $("al-col-audio").classList.toggle("oculta-movil",b.dataset.alTab!=="audio");
    $("al-col-texto").classList.toggle("oculta-movil",b.dataset.alTab!=="texto");
    // el audio NO se pausa al cambiar a Texto
  });
  $("al-audio").addEventListener("ended",()=>{ if(parte+1<LIBROS[libro].partes.length) reproducir(parte+1); });
  pintar(); mostrarTexto();
};
})();
