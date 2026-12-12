import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import PageSeo from "@/components/PageSeo";
import { buildWhatsAppUrl, MONTE_MESSAGE } from "@/lib/whatsapp";
import "./monte.css";

const media = "/media/monte";
const demos = [
  { id: "jornada", title: "Em que fase está o projeto?", text: "Da medição ao executivo, da fabricação à montagem. Veja a etapa atual antes de responder ao cliente.", alt: "Jornada do projeto com a etapa Fabricação destacada entre Executivo e Entrega." },
  { id: "fabrica", title: "O que falta sair da fábrica?", text: "Consulte pedidos em produção e identifique os que passaram do prazo prometido pelo fornecedor.", alt: "Painel de compras e fabricação com filtros de pedido e indicador de prazo vencido." },
  { id: "montagem", title: "Como ficou a montagem?", text: "A equipe de campo registra fotos da chegada e do serviço pronto na ordem de serviço.", alt: "Ordem de serviço no celular com os campos Fotos do antes e Fotos do depois." },
];

function Contact() {
  return <a className="mont-contact" href={buildWhatsAppUrl(MONTE_MESSAGE)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Conversar sobre o Montê <ArrowUpRight size={17} /></a>;
}

export default function Monte() {
  return <main className="mont">
    <PageSeo path="/monte/" title="Montê | Gestão para lojas de móveis planejados | Codexy" description="Acompanhe projetos, pedidos de fábrica, montagem e prazos da sua loja de planejados com o Montê, sistema da Codexy." image={media + "/cozinha.webp"} imageAlt="Cozinha planejada com armários em madeira" />
    <header className="mont-nav"><a href="/" aria-label="Página inicial da Codexy">Codexy</a><span>/</span><a href="#inicio" className="mont-word">Montê</a><nav aria-label="Navegação do Montê"><a href="#demonstracao">Demonstração</a><a href="#telas">Telas do sistema</a></nav></header>
    <section id="inicio" className="mont-hero">
      <div className="mont-intro"><p className="mont-label">Gestão para lojas de planejados</p><h1>Cada projeto,<br/>da venda à <em>montagem.</em></h1><p className="mont-lead">Veja em que fase está cada ambiente, o que a fábrica precisa entregar e qual montagem pede atenção.</p><Contact/><a className="mont-jump" href="#demonstracao">Ver o Montê em ação <ArrowDown size={16}/></a></div>
      <img className="mont-room" src={media+"/cozinha.webp"} alt="Cozinha planejada com armários de madeira e bancada integrada" {...{ fetchpriority: "high" }}/>
    </section>
    <section id="demonstracao" className="mont-film"><div><p className="mont-label">Demonstração</p><h2>Qual entrega precisa de atenção hoje?</h2><p>Veja como o Montê destaca prazos vencidos para você decidir com a equipe o próximo passo.</p></div>
      <video controls playsInline preload="none" width="1280" height="720" poster={media+"/poster.jpg"} aria-label="Demonstração do Montê sobre prazos"><source src={media+"/apresentacao.mp4"} type="video/mp4"/><track kind="captions" srcLang="pt-BR" label="Português" src={media+"/legendas.vtt"}/></video>
    </section>
    <section id="telas" className="mont-gallery"><p className="mont-label">Dentro do sistema</p><h2>Do escritório à obra.</h2><div className="mont-grid">{demos.map(d=><article key={d.id}><a className="mont-capture" href={media+"/"+d.id+".webp"} target="_blank" rel="noreferrer" aria-label={"Ampliar tela: "+d.title}><img src={media+"/"+d.id+".webp"} loading="lazy" alt={d.alt}/><ArrowUpRight size={16}/></a><h3>{d.title}</h3><p>{d.text}</p></article>)}</div></section>
    <section className="mont-end"><div><p className="mont-label">Montê por Codexy</p><h2>Como sua loja acompanha os projetos hoje?</h2></div><Contact/></section>
  </main>;
}
