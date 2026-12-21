import { useState } from "react";
import { Activity, BadgeCheck, Bot, Boxes, ChartNoAxesCombined, ClipboardCheck, LayoutDashboard, PackageSearch, Search, Send, Settings, ShoppingBag, Sparkles } from "lucide-react";

const menu = [
  ["Visão geral", LayoutDashboard], ["Pesquisa de produtos", PackageSearch],
  ["Ranking de oportunidades", ChartNoAxesCombined], ["Catálogo", Boxes],
  ["Estúdio de campanhas", Sparkles], ["Central de aprovações", ClipboardCheck],
  ["Publicações", Send], ["Relatórios", Activity], ["Configurações", Settings]
] as const;

export default function App() {
  const [active, setActive] = useState("Visão geral");
  const [query, setQuery] = useState("");
  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><img src="/logo-ofertas-toquio.svg" alt="Ofertas Tóquio" /><div><b>OFERTAS TÓQUIO</b><small>INTELLIGENCE CENTER</small></div></div>
      <div className="workspace"><span className="dot"/> OPERAÇÃO SUPERVISIONADA</div>
      <nav>{menu.map(([label, Icon]) => <button key={label} className={active===label?"nav active":"nav"} onClick={()=>setActive(label)}><Icon size={18}/>{label}</button>)}</nav>
      <div className="side-bottom"><Bot size={18}/> Inteligência artificial <span className="online">●</span></div>
    </aside>
    <main className="main">
      <header><div><small>OFERTAS TÓQUIO / PAINEL</small><h1>{active}</h1></div><div className="admin"><span className="avatar">OT</span><div><b>Administrador</b><small>Controle total</small></div></div></header>
      <section className="welcome"><div><span className="eyebrow">CENTRAL DE INTELIGÊNCIA COMERCIAL</span><h2>Encontre oportunidades.<br/><em>Transforme tendências em vendas.</em></h2><p>Pesquise, avalie e gerencie campanhas de afiliados em um único lugar.</p></div><img src="/logo-ofertas-toquio.svg" alt="" /></section>
      <div className="section-title"><div><h3>Visão da operação</h3><p>Indicadores serão alimentados após conectar as plataformas.</p></div><span className="status">● MODO SUPERVISIONADO</span></div>
      <section className="stats">
        {[["Produtos pesquisados","—","Aguardando fontes"],["Oportunidades aprovadas","—","Aguardando análise"],["Campanhas em aprovação","—","Nenhuma campanha conectada"],["Comissões confirmadas","R$ —","Aguardando integração"]].map(([label,value,note])=><article className="stat" key={label}><small>{label}</small><strong>{value}</strong><span>{note}</span></article>)}
      </section>
      <section className="lower">
        <article className="panel"><div className="panel-head"><div><h3>Fila de aprovação</h3><p>Você autoriza cada campanha antes da publicação.</p></div><BadgeCheck/></div><div className="empty"><ClipboardCheck size={32}/><b>Nenhuma campanha aguardando</b><span>Quando houver conteúdo preparado, ele aparecerá aqui para sua revisão.</span></div></article>
        <article className="panel"><div className="panel-head"><div><h3>Pesquisa rápida</h3><p>Prepare uma busca para a próxima análise.</p></div><Search/></div><form onSubmit={e=>{e.preventDefault();setActive("Pesquisa de produtos")}}><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ex.: organizadores, fones, utensílios..."/><button className="primary" type="submit">Preparar pesquisa</button></form><div className="hint"><ShoppingBag size={16}/> Nenhum produto será publicado sem aprovação.</div></article>
      </section>
      <footer>OFERTAS TÓQUIO © 2026 · Plataforma própria de inteligência de afiliados</footer>
    </main>
  </div>;
}
