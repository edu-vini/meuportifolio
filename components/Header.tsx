"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#projetos", code: "01", label: "Projetos" },
  { href: "#stack", code: "02", label: "Stack" },
  { href: "#trajetoria", code: "03", label: "Trajetória" },
  { href: "#contato", code: "04", label: "Contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="bar">
      <div className="wrap">
        <a className="brand" href="#topo" onClick={() => setOpen(false)}>
          <b>VS</b> <span className="brand-name">vinicius.santos</span>
        </a>

        <nav className="desktop-nav" aria-label="Seções">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>

        <div className="bar-right">
          <span className="status" aria-label="Caixa aberto · aceitando projetos" title="Caixa aberto · aceitando projetos">
            <span className="dot" aria-hidden="true" />
            <span className="status-label" aria-hidden="true">Caixa aberto</span>
            <span className="status-extra" aria-hidden="true"> · aceitando projetos</span>
          </span>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Fechar ✕" : "Menu ☰"}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Navegação mobile">
          <div className="wrap mobile-nav-inner">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                <span className="nav-code">{item.code}</span>
                <span>{item.label}</span>
                <span className="nav-arrow" aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
