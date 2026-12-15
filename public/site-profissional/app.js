const $=s=>document.querySelector(s), c=config;
const key=new URLSearchParams(location.search).get("personagem");
const [id,a,b,color,accent]=c.personagens[Object.hasOwn(c.personagens,key)?key:c.padrao];
document.documentElement.style.setProperty("--bg",color);
document.documentElement.style.setProperty("--pop",accent);
$(".art img").src="assets/"+id+".webp";
$("h1 span").textContent=a;
$("h1 strong").textContent=b;
$(".copy p").textContent=c.chamada;
$(".note span").textContent=$("footer span").textContent=c.produto;
$("em").textContent=c.preco;
$(".note small").textContent=c.periodo;
$("footer strong").textContent="R$ "+c.preco+c.periodo;
$("#faq .wa").textContent="WhatsApp "+c.telefone;
document.querySelectorAll(".wa").forEach(link=>link.href="https://wa.me/55"+c.telefone.replace(/\D/g,"")+"?text="+encodeURIComponent(c.mensagem));
function add(parent,tag,txt){
  const el=document.createElement(tag);
  el.textContent=txt;
  parent.append(el);
  return el;
}
const {nome,ramo,projetos}=c.exemplo;
const portfolio=$("#portfolio");
let active=0;
const panels=document.querySelectorAll(".panel");
for(const panel of panels){
  panel.append($("#mini").content.cloneNode(true));
  panel.querySelector(".brand").textContent=nome+".";
  panel.parentElement.onclick=()=>portfolio.showModal();
}
$(".expand").onclick=()=>portfolio.showModal();
$(".mast strong").textContent=nome+" "+ramo;
$(".mast button").onclick=()=>portfolio.close();
function selectRoom(i){
  active=(i+projetos.length)%projetos.length;
  const [room,line,italic,desc,asset]=projetos[active];
  const path="assets/"+asset+".jpg";
  const number=String(active+1).padStart(2,"0");
  for(const panel of panels){
    const put=(selector,value)=>panel.querySelector(selector).textContent=value;
    panel.querySelector("img").src=path;
    put("small",ramo+"  /  "+room);
    put(".headline",line);
    put("i",italic);
    put(".progress",number+" ━━━ 0"+projetos.length);
  }
  $(".project img").src=path;
  $(".project img").alt=room;
  $(".project small").textContent=number+" / "+room;
  $(".project h3").textContent=line+" "+italic;
  $(".project p").textContent=desc;
  for(const group of [$(".rooms"),$(".thumbs")]){
    [...group.children].forEach((button,j)=>button.setAttribute("aria-pressed",j===active));
  }
}
projetos.forEach(([room,,,,asset],i)=>{
  add($(".rooms"),"button",room).onclick=()=>selectRoom(i);
  const thumb=add($(".thumbs"),"button",room);
  thumb.style.backgroundImage="linear-gradient(#0005,#0008),url(assets/"+asset+".jpg)";
  thumb.onclick=()=>selectRoom(i);
});
$(".browse button").onclick=()=>selectRoom(active-1);
$(".browse button:last-child").onclick=()=>selectRoom(active+1);
portfolio.onkeydown=e=>{
  if(e.key==="ArrowRight")selectRoom(active+1);
  if(e.key==="ArrowLeft")selectRoom(active-1);
};
selectRoom(0);
for(const [title,body] of c.etapas){
  const li=add($("ol"),"li","");
  add(li,"h3",title);add(li,"p",body);
}
for(const [q,answer] of c.faq){
  const d=add($("#questions"),"details","");
  add(d,"summary",q);add(d,"p",answer);
}
$("#pay").onclick=()=>{
  if(c.demo===false && /^https:\/\/(www\.)?(mercadopago\.com\.br|mercadopago\.com|mpago\.la)\//.test(c.mercadoPagoURL)) location.assign(c.mercadoPagoURL);
  else $("dialog").showModal();
};
function fit(){
  for(const el of document.querySelectorAll("h1>*")){
    el.style.fontSize="";
    const max=$("h1").clientWidth*.98;
    if(el.offsetWidth>max) el.style.fontSize=parseFloat(getComputedStyle(el).fontSize)*max/el.offsetWidth+"px";
  }
}
document.fonts.ready.then(fit);
window.addEventListener("resize",fit);
