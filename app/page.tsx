import Receipt from "@/components/Receipt";
import ProjectGrid from "@/components/ProjectGrid";
import StackKeypad from "@/components/StackKeypad";
import Contact from "@/components/Contact";
import { GITHUB_USER, stats, timeline } from "@/data/portfolio";

const stackRows: [string, string][] = [
  ["Front-end", "Next.js (App Router, Server Components), TypeScript, React, HTML5, CSS3."],
  ["Back-end", "PHP (Laravel, Adianti, Blade), Java (Spring Boot, JSP, Servlets), APIs REST documentadas em Swagger/OpenAPI."],
  ["Dados", "MySQL com queries otimizadas e views analíticas; Oracle com functions, procedures e packages."],
  ["Fiscal & pagamento", "NFC-e, NFS-e (Nuvem Fiscal), ICMS, FCP, ST, TEF GetCard."],
  ["Hardware", "Impressoras térmicas de bobina via Bluetooth e ESC/POS, impressão silenciosa a partir do navegador."],
  ["Infra", "Docker, Tomcat, Composer, Vercel, pipelines no GitHub Actions com lint, testes e deploy."],
];

export default function Home() {
  return (
    <>
      <header className="bar">
        <div className="wrap">
          <a className="brand" href="#topo"><b>VS</b> vinicius.santos</a>
          <nav aria-label="Seções">
            <a href="#projetos">Projetos</a>
            <a href="#stack">Stack</a>
            <a href="#trajetoria">Trajetória</a>
            <a href="#contato">Contato</a>
          </nav>
          <span className="status"><span className="dot" />Caixa aberto · aceitando projetos</span>
        </div>
      </header>

      <main id="topo">
        <section className="hero">
          <div className="wrap">
            <div className="hero-copy">
              <span className="eyebrow">Desenvolvedor Web &amp; Backend · João Pessoa, PB</span>
              <h1>
                Software que fatura, imprime <span className="wide">e não para</span> no meio da <span className="strike">venda</span>.
              </h1>
              <p className="lede">
                Sou o Vinicius Santos. Construo <strong>ERPs, PDVs e APIs REST</strong> e interfaces em <strong>Next.js com TypeScript</strong> para
                operações em que um cupom travado é cliente perdido na fila. Trabalho com regras fiscais (NFC-e, NFS-e, ICMS, ST), integrações TEF,
                impressão direta e migração de sistemas legados em Clipper e Fivewin para a web.
              </p>
              <div className="hero-actions">
                <a className="btn primary" href="#contato">Abrir um chamado →</a>
                <a className="btn" href="#projetos">Ver as comandas</a>
              </div>
              <div className="meta-row">
                <span>Next.js · TypeScript</span>
                <span>PHP · Laravel · Adianti</span>
                <span>Java · Spring Boot</span>
                <span>MySQL · Oracle</span>
              </div>
            </div>
            <Receipt />
          </div>
        </section>

        <section className="strip" aria-label="Números">
          <div className="wrap">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="n">{s.value}{s.unit && <small>{s.unit}</small>}</div>
                <div className="l">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="projetos">
          <div className="wrap"><ProjectGrid /></div>
        </section>

        <section id="stack" className="alt">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="eyebrow">Teclado do caixa</span>
                <h2 className="mt-s">Stack, tecla por tecla</h2>
              </div>
              <p>Toque numa tecla para ver onde cada ferramenta entra no dia a dia. O medidor mostra o quanto ela aparece nos projetos.</p>
            </div>
            <div className="pdv">
              <StackKeypad />
              <div className="stack-list">
                {stackRows.map(([k, v]) => (
                  <div className="r" key={k}><span className="eyebrow">{k}</span><div>{v}</div></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="trajetoria">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="eyebrow">Fechamento de caixa</span>
                <h2 className="mt-s">Trajetória</h2>
              </div>
              <p>Do técnico em eletrotécnica ao back-end de sistemas fiscais. O hardware nunca saiu da história.</p>
            </div>
            <div className="log">
              <div className="log-head"><span>Relatório X · Operador VS</span><span>Período 2016 – 2026</span></div>
              {timeline.map((t) => (
                <article className="entry" key={t.role}>
                  <time>{t.period}</time>
                  <div>
                    <h3>{t.role}</h3>
                    <div className="org">{t.org}</div>
                    <p>{t.text}</p>
                  </div>
                  <span className={`badge ${t.open ? "open" : "closed"}`}>{t.status}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="alt">
          <Contact />
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>© 2026 Vinicius Santos · Feito com Next.js e TypeScript em João Pessoa, PB</span>
          <span>
            <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">github.com/{GITHUB_USER}</a> · contatos e números ilustrativos
          </span>
        </div>
      </footer>
    </>
  );
}
