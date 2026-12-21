import { useMemo, useState } from "react";
import {
  Activity, BadgeCheck, Bot, Boxes, ChartNoAxesCombined, ClipboardCheck,
  CreditCard, Database, FileText, Globe2, LayoutDashboard, PackageSearch,
  Search, Send, Settings, ShieldCheck, ShoppingBag, Sparkles, Users
} from "lucide-react";

const sections = [
  { label: "Visão geral", icon: LayoutDashboard, group: "Operação" },
  { label: "Produtos descobertos", icon: PackageSearch, group: "Operação" },
  { label: "Em análise", icon: Search, group: "Operação" },
  { label: "Aprovados", icon: BadgeCheck, group: "Operação" },
  { label: "Rejeitados / Arquivados", icon: Boxes, group: "Operação" },
  { label: "Campanhas", icon: Sparkles, group: "Marketing" },
  { label: "Central de aprovações", icon: ClipboardCheck, group: "Marketing" },
  { label: "Canais sociais", icon: Send, group: "Marketing" },
  { label: "Plataformas afiliadas", icon: ShoppingBag, group: "Conexões" },
  { label: "Integrações / APIs", icon: Database, group: "Conexões" },
  { label: "Vendas e comissões", icon: CreditCard, group: "Resultados" },
  { label: "Relatórios", icon: ChartNoAxesCombined, group: "Resultados" },
  { label: "Atividades", icon: Activity, group: "Administração" },
  { label: "Configurações", icon: Settings, group: "Administração" }
] as const;

const descriptions: Record<string, string> = {
  "Produtos descobertos": "Oportunidades importadas ou cadastradas aguardando triagem.",
  "Em análise": "Avalie preço, comissão, reputação, concorrência e potencial comercial.",
  "Aprovados": "Produtos liberados pelo administrador para preparação de campanhas.",
  "Rejeitados / Arquivados": "Itens recusados ou retirados da operação, com histórico preservado.",
  "Campanhas": "Crie rascunhos, organize criativos e prepare conteúdos por canal.",
  "Central de aprovações": "Revise cada campanha. A autorização humana é obrigatória.",
  "Canais sociais": "Instagram, TikTok e Facebook — publicação automática desativada.",
  "Plataformas afiliadas": "Catálogo de provedores previstos para integração oficial.",
  "Integrações / APIs": "Gerencie credenciais no backend. Nenhuma chave é solicitada nesta prévia pública.",
  "Vendas e comissões": "Registre dados manuais ou importe relatórios oficiais, sem estimar resultados.",
  "Relatórios": "Indicadores serão exibidos somente quando houver dados verificáveis.",
  "Atividades": "Trilha de auditoria das ações administrativas.",
  "Configurações": "Preferências e parâmetros gerais da plataforma."
};

const providers = [
  ["Amazon Afiliados", "Programa de afiliados", "Pendente de integração"],
  ["Shopee Afiliados", "Programa de afiliados", "Pendente de integração"],
  ["Mercado Livre", "Programa de afiliados", "Pendente de integração"],
  ["AliExpress", "Programa de afiliados", "Pendente de integração"],
  ["Instagram", "Rede social", "Pendente de integração"],
  ["TikTok", "Rede social", "Pendente de integração"],
  ["Facebook", "Rede social", "Pendente de integração"]
];

function EmptyState({ title, detail }: { title: string; detail: string }) {
  return <div className="empty"><ClipboardCheck size={30}/><b>{title}</b><span>{detail}</span></div>;
}

export default function App() {
  const [active, setActive] = useState("Visão geral");
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const groups = useMemo(() => [...new Set(sections.map(item => item.group))], []);
  const current = sections.find(item => item.label === active) ?? sections[0];
  const Icon = current.icon;

  return <div className="shell">
    <aside className={mobileOpen ? "sidebar mobile-open" : "sidebar"}>
      <div className="brand"><img src="/ofertas-T-quio/logo-ofertas-toquio.svg" alt="Ofertas Tóquio"/><div><b>OFERTAS TÓQUIO</b><small>INTELLIGENCE CENTER</small></div></div>
      <div className="workspace"><span className="dot"/> AMBIENTE DE CONFERÊNCIA</div>
      <nav>{groups.map(group => <div className="nav-group" key={group}><small>{group}</small>{sections.filter(item => item.group === group).map(item => { const ItemIcon = item.icon; return <button key={item.label} className={active===item.label?"nav active":"nav"} onClick={()=>{setActive(item.label);setMobileOpen(false)}}><ItemIcon size={17}/><span>{item.label}</span></button>})}</div>)}</nav>
      <div className="side-bottom"><ShieldCheck size={17}/> Operação supervisionada <span className="online">●</span></div>
    </aside>
    <main className="main">
      <header><button className="mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Abrir menu">☰</button><div><small>OFERTAS TÓQUIO / PRÉVIA ADMINISTRATIVA</small><h1>{active}</h1></div><div className="admin"><span className="avatar">OT</span><div><b>Ambiente de conferência</b><small>Sem conexão com dados reais</small></div></div></header>
      <div className="preview-notice"><ShieldCheck size={16}/> PRÉVIA PÚBLICA — interface para avaliação. Não insira senhas, tokens ou dados pessoais.</div>
      {active === "Visão geral" ? <>
        <section className="welcome"><div><span className="eyebrow">CENTRAL DE INTELIGÊNCIA COMERCIAL</span><h2>Encontre oportunidades.<br/><em>Transforme tendências em vendas.</em></h2><p>Pesquise, avalie e gerencie ofertas de afiliados em um único lugar.</p></div><img src="/ofertas-T-quio/logo-ofertas-toquio.svg" alt=""/></section>
        <div className="section-title"><div><h3>Visão da operação</h3><p>Os indicadores serão alimentados após a conexão segura do backend.</p></div><span className="status">● PUBLICAÇÃO AUTOMÁTICA DESATIVADA</span></div>
        <section className="stats">{[["Produtos descobertos","—"],["Em análise","—"],["Campanhas aguardando aprovação","—"],["Comissões confirmadas","—"]].map(([label,value])=><article className="stat" key={label}><small>{label}</small><strong>{value}</strong><span>Sem dados conectados</span></article>)}</section>
        <section className="lower"><article className="panel"><div className="panel-head"><div><h3>Fila de aprovação</h3><p>O administrador autoriza cada campanha.</p></div><BadgeCheck/></div><EmptyState title="Nenhuma campanha carregada" detail="A fila será exibida quando o backend estiver protegido e conectado."/></article><article className="panel"><div className="panel-head"><div><h3>Pesquisa de produtos</h3><p>Prepare um termo para a próxima análise.</p></div><Search/></div><form onSubmit={e=>{e.preventDefault();setActive("Produtos descobertos")}}><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ex.: organizadores, fones, utensílios..." aria-label="Termo de pesquisa"/><button className="primary" type="submit">Ir para produtos</button></form><div className="hint"><ShoppingBag size={16}/> Nenhum produto será divulgado sem aprovação humana.</div></article></section>
      </> : <section className="content-panel">
        <div className="content-heading"><span className="content-icon"><Icon size={22}/></span><div><h2>{active}</h2><p>{descriptions[active] ?? "Área administrativa da plataforma."}</p></div></div>
        {active === "Plataformas afiliadas" || active === "Canais sociais" ? <div className="provider-list">{providers.filter(p=>active==="Plataformas afiliadas"?p[1]==="Programa de afiliados":p[1]==="Rede social").map(p=><div className="provider" key={p[0]}><div><b>{p[0]}</b><small>{p[1]}</small></div><span className="pending">{p[2]}</span></div>)}</div> :
        active === "Integrações / APIs" ? <><div className="security-callout"><ShieldCheck size={19}/><div><b>Área de credenciais protegida</b><span>O formulário de segredos será habilitado somente após autenticação administrativa e criptografia no servidor. Esta página pública não coleta nem armazena credenciais.</span></div></div><div className="provider-list">{providers.map(p=><div className="provider" key={p[0]}><div><b>{p[0]}</b><small>{p[1]}</small></div><span className="pending">Não configurada</span></div>)}</div></> :
        <EmptyState title="Módulo preparado para implementação" detail="Nenhum dado fictício é exibido. O módulo será ativado quando sua API, permissões e persistência estiverem implementadas e testadas."/>}
      </section>}
      <footer>OFERTAS TÓQUIO © 2026 · CURADORIA DE OFERTAS COM SUPERVISÃO HUMANA</footer>
    </main>
  </div>;
}
