import { ArrowUpRight, Camera, Check, ClockAlert, Factory, ImageOff, LayoutGrid, MessageCircle, PhoneCall, Play, ShoppingBag, TimerOff, Wrench } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import PageSeo from "@/components/PageSeo";
import { buildWhatsAppUrl, MONTE_MESSAGE } from "@/lib/whatsapp";
import "./monte.css";

const media = "/media/monte";

const pains = [
  { Icon: PhoneCall, t: "Projeto parado, ninguém sabe a fase", d: "O cliente liga e você precisa perguntar para três pessoas." },
  { Icon: TimerOff, t: "Fábrica atrasa e o cliente cobra", d: "Você descobre o atraso pela cobrança, não pelo sistema." },
  { Icon: ImageOff, t: "Montagem sem registro", d: "Sem foto do antes e do depois, o serviço não fica provado." },
];
const steps = [
  { Icon: ShoppingBag, t: "Venda", d: "Cadastre o projeto. Cada ambiente ganha uma fase." },
  { Icon: Factory, t: "Fábrica", d: "Acompanhe os pedidos e veja o que passou do prazo prometido." },
  { Icon: Wrench, t: "Montagem", d: "A equipe registra as fotos na ordem de serviço." },
];
const demos = [
  { n: "01", name: "JORNADA", Icon: LayoutGrid, id: "jornada", w: 745, h: 375, title: "Saiba em que fase está cada ambiente.", text: "Da venda à assistência técnica, a etapa atual fica destacada. Você responde ao cliente sem ligar para ninguém.", points: ["Etapas de Venda a Assistência Técnica", "Prazos em dias úteis por ambiente"], alt: "Jornada do projeto com a etapa Fabricação destacada entre Executivo e Entrega." },
  { n: "02", name: "FÁBRICA", Icon: ClockAlert, id: "fabrica", w: 660, h: 375, title: "Veja o prazo vencido antes do cliente cobrar.", text: "Pedidos em produção e atrasados aparecem juntos, com o prazo prometido por projeto.", points: ["Atrasados e Em produção em destaque", "Pedido feito, Confirmado, Em produção e Pronto"], alt: "Painel de compras e fabricação com indicadores de atrasados e em produção." },
  { n: "03", name: "MONTAGEM", Icon: Camera, id: "montagem", w: 355, h: 220, title: "Registre o serviço pronto na ordem de serviço.", text: "A equipe de campo tira as fotos do antes e do depois no celular, direto na ordem de serviço.", points: ["Fotos do antes e do depois", "Foto do depois obrigatória para dar baixa"], alt: "Ordem de serviço no celular com os campos Fotos do antes e Fotos do depois." },
];
const faqs = [
  { q: "Para quem é o Montê?", a: "Para donos e equipes de lojas de móveis planejados que querem acompanhar projetos, pedidos de fábrica e montagens em um só lugar." },
  { q: "Preciso instalar alguma coisa?", a: "Explicamos na conversa, de acordo com o jeito que a sua loja trabalha hoje." },
  { q: "Minha equipe de montagem consegue usar no celular?", a: "A tela de ordem de serviço mostrada nesta página foi feita para o celular, com campos de fotos do antes e do depois. Na conversa mostramos como fica na sua equipe." },
  { q: "Quanto tempo leva para começar?", a: "Depende da sua operação. Explicamos na conversa." },
  { q: "Quanto custa?", a: "O valor é combinado na conversa, conforme a necessidade da sua loja." },
  { q: "Como é a conversa inicial?", a: "Pelo WhatsApp, sem formulário. Você conta como acompanha os projetos hoje e mostramos o Montê na prática." },
];

function Contact({ label = "Quero ver o Montê na minha loja", className = "" }: { label?: string; className?: string }) {
  return <a className={"mont-contact " + className} href={buildWhatsAppUrl(MONTE_MESSAGE)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> {label} <ArrowUpRight size={17} aria-hidden="true" /></a>;
}

export default function Monte() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const watch = () => {
    video.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    void video.current?.play().catch(() => video.current?.focus());
  };
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>(".mont [data-reveal]"));
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("mont-anim");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    items.forEach((i) => io.observe(i));
    return () => { io.disconnect(); document.documentElement.classList.remove("mont-anim"); };
  }, []);
  return <main className="mont">
    <PageSeo path="/monte/" title="Montê | Saiba qual projeto, entrega ou montagem está atrasada | Codexy" description="Veja em segundos a fase de cada projeto, os pedidos de fábrica fora do prazo e as fotos da montagem. Montê, sistema da Codexy para lojas de planejados." image={media + "/cozinha.webp"} imageAlt="Cozinha planejada com armários em madeira" />
    <header className="mont-nav"><a href="/" aria-label="Página inicial da Codexy" className="mont-brand">Codexy<span>/</span><b>Montê</b></a><nav aria-label="Navegação do Montê"><a href="#como">Como funciona</a><a href="#telas">Telas</a><a href="#duvidas">Dúvidas</a></nav><Contact label="Falar no WhatsApp" className="mont-head-cta"/></header>

    <section id="inicio" className="mont-hero">
      <div className="mont-hero-copy">
        <div><p className="mont-eyebrow"><i/> MONTÊ · PARA LOJAS DE PLANEJADOS</p><h1>Saiba em segundos qual projeto, entrega ou <em>montagem</em> está atrasada.</h1></div>
        <div className="mont-intro"><p>Chega de cobrança de cliente e de ligação para a fábrica.</p><div className="mont-actions"><Contact/><button type="button" className="mont-watch" onClick={watch}><Play size={15} fill="currentColor" aria-hidden="true"/> Ver demonstração</button></div><small>Conversa direta no WhatsApp, sem formulário.</small></div>
      </div>
      <div className="mont-shell">
        <div className="mont-shell-head"><i/> POR DENTRO DO MONTÊ</div>
        <div className="mont-player"><video ref={video} onPlay={() => setStarted(true)} controls playsInline preload="none" width="1280" height="720" poster={media+"/poster.jpg"} aria-label="Demonstração do Montê, vídeo com legendas"><source src={media+"/apresentacao.mp4"} type="video/mp4"/><track kind="captions" srcLang="pt-BR" label="Português" src={media+"/legendas.vtt"}/></video>{!started && <button type="button" className="mont-play" onClick={watch} aria-label="Assistir à demonstração do Montê"><Play size={28} fill="currentColor" aria-hidden="true"/></button>}</div>
        <div className="mont-shell-foot"><ul aria-label="O que o vídeo mostra"><li>Fase por ambiente</li><li>Prazos vencidos</li><li>Fotos da montagem</li></ul><a href="#telas">Explore as telas ↓</a></div>
      </div>
    </section>

    <section id="problema" className="mont-sec"><div className="mont-head"><p className="mont-eyebrow"><i/> O PROBLEMA</p><h2>Onde os projetos <span>se perdem.</span></h2></div>
      <div className="mont-cols">{pains.map((x,i)=><article key={x.t} className="mont-pain" data-reveal><span className="mont-pico"><x.Icon size={22} aria-hidden="true"/></span><b>0{i+1}</b><h3>{x.t}</h3><p>{x.d}</p></article>)}</div></section>

    <section id="como" className="mont-sec mont-alt"><div className="mont-head"><p className="mont-eyebrow"><i/> A SOLUÇÃO</p><h2>Três passos. <span>Um fio só.</span></h2></div>
      <ol className="mont-steps">{steps.map((x,i)=><li key={x.t} data-reveal><span className="mont-ico"><x.Icon size={24} aria-hidden="true"/></span><small>PASSO {i+1}</small><h3>{x.t}</h3><p>{x.d}</p></li>)}</ol><Contact/></section>

    <section id="telas" className="mont-sec"><div className="mont-head"><p className="mont-eyebrow"><i/> O RESULTADO</p><h2>Menos cobrança. Menos retrabalho. <span>Prazo na mão.</span></h2></div>
      <div className="mont-demos">{demos.map(d=><article key={d.id} className="mont-demo" data-reveal>
        <div className="mont-demo-copy"><p className="mont-demo-label"><span>{d.n}</span>{d.name}</p><h3>{d.title}</h3><p>{d.text}</p><ul>{d.points.map(p=><li key={p}><Check size={17} aria-hidden="true"/>{p}</li>)}</ul><a href={media+"/"+d.id+".webp"} target="_blank" rel="noreferrer" className="mont-link">Ver captura ampliada <ArrowUpRight size={16} aria-hidden="true"/><span className="sr-only"> (nova aba)</span></a></div>
        <div className="mont-frame"><div className="mont-bar-top"><span/><span/><span/><b>Montê / {d.name.toLocaleLowerCase("pt-BR")}</b></div><div className="mont-frame-body"><img src={media+"/"+d.id+".webp"} width={d.w} height={d.h} loading="lazy" alt={d.alt}/></div><p className="mont-cap">Captura real do sistema</p></div>
      </article>)}</div></section>

    <section className="mont-band"><img src={media+"/cozinha.webp"} alt="" loading="lazy"/><div><h2>Veja o Montê funcionando na sua loja.</h2><p>Você conta como acompanha os projetos hoje. A gente mostra o Montê na prática.</p><Contact/></div></section>

    <section id="duvidas" className="mont-sec mont-faqsec"><div className="mont-head"><p className="mont-eyebrow"><i/> PERGUNTAS FREQUENTES</p><h2>Dúvidas <span>comuns.</span></h2></div>
      <div className="mont-faq">{faqs.map(f=><details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></section>

    <section className="mont-end"><h2>Qual projeto está atrasado hoje na sua loja?</h2><Contact/></section>
    <footer className="mont-foot"><span>Montê, sistema da Codexy</span><a href="/">codexy.com.br</a></footer>
    <div className="mont-bar"><Contact label="Quero ver o Montê"/></div>
  </main>;
}
