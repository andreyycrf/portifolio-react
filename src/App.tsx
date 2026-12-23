import { useEffect, useState, type PointerEvent } from "react";
import { motion, MotionConfig } from "framer-motion";
import cvb from "./assets/images/conventions.png";
import avatar from "./assets/images/avatar.jpeg";
import ifpb from "./assets/images/ifpboficial_logo.jpg";
import CodeBackground from "./CodeBackground";
import "./styles.css";

const EMAIL = "andreyclaudinoass@gmail.com";
const GH = "https://github.com/andreyycrf";
const nav = [["sobre", "Sobre"], ["stack", "Stack"], ["projetos", "Projetos"], ["trajetoria", "Trajetória"], ["contato", "Contato"]];
const socials = [["GitHub", GH], ["LinkedIn", "https://www.linkedin.com/in/andrey-claudino/"], ["Instagram", "https://www.instagram.com/andreyycrf/"]];

const stack = [
  ["Linguagens", "Java, TypeScript, Python"],
  ["Front-end", "React, HTML, CSS, JavaScript"],
  ["Ferramentas e back-end", "Git, GitHub, Spring Boot, MySQL, Supabase"],
];

type Project = { name: string; about: string; problem: string; role: string; tech: string; features: string[]; demo?: string; image?: string; note?: string };
const projects: Project[] = [
  { name: "CG Convention & Visitors Bureau", image: cvb, about: "Site para uma empresa real de Campina Grande, feito no Projeto Integrador da Bolsa Futuro Digital.", problem: "Dar à instituição um canal para divulgar o turismo e os eventos da cidade.", role: "Em equipe, ajudei nos textos, na tradução, na parte dos associados e nas imagens da seção “Conheça Campina”.", tech: "React, TypeScript, Material UI", features: ["Divulgação do turismo de eventos e negócios", "Área de associados", "Seção “Conheça Campina”"], demo: "https://www.cvbcg.com.br/", note: "Projeto em equipe." },
  { name: "AVIN/CPA 2.0", image: ifpb, about: "Pesquisa no IFPB sobre uma ferramenta de análise de dados para Comissões Próprias de Avaliação.", problem: "Manter e evoluir a ferramenta usada no contexto das CPAs.", role: "Ajustes no módulo de questionários, APIs e organização do código.", tech: "React, Google Apps Script", features: ["Módulo de questionários"], demo: "https://www.ifpb.edu.br/cpa/apresentacao", note: "O link leva à página institucional da CPA, não a uma demonstração." },
];

const timeline = [
  ["2026, em andamento", "Análise e Desenvolvimento de Sistemas", "UEPB"],
  ["2025", "Bolsa Futuro Digital: Front-end com React", "Softex Pernambuco, 200 horas. Projeto Integrador para o CG Convention & Visitors Bureau."],
  ["Durante o técnico", "Extensão e pesquisa: AVIN/CPA 2.0", "IFPB, Campus Soledade"],
  ["2024 a 2025", "Técnico em Informática Subsequente", "IFPB, concluído em 2025"],
];

// Cada letra do nome engrossa conforme o cursor se aproxima.
function stretch(e: PointerEvent<HTMLElement>) {
  e.currentTarget.querySelectorAll<HTMLElement>("i").forEach((l) => {
    const r = l.getBoundingClientRect();
    const d = Math.hypot(e.clientX - r.x - r.width / 2, e.clientY - r.y - r.height / 2);
    l.style.fontWeight = String(Math.round(800 - Math.min(d, 300) * 2));
  });
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [status, setStatus] = useState("Copiar e-mail");

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55%" });
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const copy = () => navigator.clipboard.writeText(EMAIL).then(() => setStatus("E-mail copiado"), () => setStatus("Não foi possível copiar"));

  return (
    <MotionConfig reducedMotion="user">
      <CodeBackground />
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <header>
        <a href="#inicio" className="brand">Andrey Claudino</a>
        <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? "Fechar" : "Menu"}</button>
        <nav id="nav" className={open ? "open" : ""}>
          {nav.map(([id, label]) => <a key={id} href={"#" + id} aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
      </header>

      <main id="conteudo">
        <section id="inicio" className="hero" onPointerMove={stretch}>
          <h1 aria-label="Andrey Claudino">
            {["Andrey", "Claudino"].map((w) => <span key={w} aria-hidden="true">{[...w].map((c, i) => <i key={i}>{c}</i>)}</span>)}
          </h1>
          <motion.div className="intro" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <img src={avatar} alt="Foto de Andrey Claudino" width="96" height="96" />
            <div>
              <p className="lead">Front-end Developer. Faço interfaces em React e gosto de entender o que acontece do outro lado da requisição, com Java e Spring Boot.</p>
              <p>React, TypeScript, JavaScript e Java</p>
              <p className="actions">
                <a className="btn solid" href="#projetos">Ver projetos</a>
                <a className="btn" href="#contato">Falar comigo</a>
                {socials.slice(0, 2).map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer">{n}</a>)}
              </p>
            </div>
          </motion.div>
        </section>

        <section id="sobre" className="split">
          <h2>Do curso técnico à graduação, construindo.</h2>
          <div>
            <p className="lead">Concluí o Técnico em Informática no IFPB em 2025 e hoje curso Análise e Desenvolvimento de Sistemas na UEPB.</p>
            <p>Meu foco é o front-end. No caminho passei por um projeto de pesquisa, um site feito em equipe para uma empresa real e estudos em Java e Python. Sigo aprimorando o que sei resolvendo problemas práticos.</p>
          </div>
        </section>

        <section id="stack" className="split">
          <h2>Com o que trabalho e estudo</h2>
          <dl>{stack.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </section>

        <section id="projetos">
          <h2>Projetos</h2>
          {projects.map((p) => (
            <motion.article key={p.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div>
                <h3>{p.name}</h3>
                <p className="lead">{p.about}</p>
                {p.image && <img src={p.image} alt={"Imagem do projeto " + p.name} loading="lazy" />}
              </div>
              <div>
                <h4>Problema</h4><p>{p.problem}</p>
                <h4>Minha contribuição</h4><p>{p.role}</p>
                <h4>Funcionalidades</h4><ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <h4>Tecnologias</h4><p>{p.tech}</p>
                <p className="actions">
                  {p.demo && <a className="btn" href={p.demo} target="_blank" rel="noreferrer">{p.name.startsWith("AVIN") ? "Página da CPA" : "Visitar site"}</a>}
                </p>
                {p.note && <small>{p.note}</small>}
              </div>
            </motion.article>
          ))}
        </section>

        <section id="trajetoria" className="split">
          <h2>Formação e experiência</h2>
          <ol>{timeline.map(([when, what, where]) => <li key={what}><time>{when}</time><h3>{what}</h3><p>{where}</p></li>)}</ol>
        </section>

        <section id="contato">
          <h2 className="big">Tem uma vaga, um projeto ou um bug interessante?</h2>
          <p className="lead"><a href={"mailto:" + EMAIL}>{EMAIL}</a></p>
          <p className="actions">
            <button className="btn solid" onClick={copy} aria-live="polite">{status}</button>
            {socials.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer">{n}</a>)}
          </p>
        </section>
      </main>
      <footer>© 2026 Andrey Claudino</footer>
    </MotionConfig>
  );
}
