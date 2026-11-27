"use client";

import { useState } from "react";
import { GITHUB_USER, LANG_COLORS, projects, type Lang } from "@/data/portfolio";

type Filter = "Todos" | Lang;
const FILTERS: Filter[] = ["Todos", "TypeScript", "JavaScript", "PHP", "Dart"];

export default function ProjectGrid() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const visible = projects.filter((p) => filter === "Todos" || p.lang === filter);

  return (
    <>
      <div className="sec-head">
        <div>
          <span className="eyebrow">Comandas abertas · github.com/{GITHUB_USER}</span>
          <h2 className="mt-s">Projetos no balcão</h2>
        </div>
        <div className="filters" role="group" aria-label="Filtrar por linguagem">
          {FILTERS.map((f) => {
            const count = f === "Todos" ? projects.length : projects.filter((p) => p.lang === f).length;
            return (
              <button key={f} id={`chip-${f}`} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {f}<span className="ct">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid">
        {visible.map((p) => {
          const code = String(projects.indexOf(p) + 1).padStart(4, "0");
          return (
            <article key={p.name} className={`ticket${p.featured && filter === "Todos" ? " feat" : ""}`}>
              <div className="t-top">
                <span>COMANDA #{code}</span>
                <span className="lang"><i style={{ background: LANG_COLORS[p.lang] }} />{p.lang}</span>
              </div>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
              <div className="t-foot">
                <span>{p.lang}</span>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer">{p.urlLabel ?? "Abrir ↗"}</a>
                ) : (
                  <span>Projeto privado</span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
