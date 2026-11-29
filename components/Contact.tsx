"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { buildWhatsAppUrl, contacts } from "@/data/portfolio";

const TYPES = [
  "Integração fiscal (NFC-e / NFS-e)",
  "PDV ou ERP sob medida",
  "Impressão térmica / hardware",
  "Migração de sistema legado",
  "Front-end em Next.js",
  "API REST",
];

interface FormState { name: string; email: string; type: string; msg: string }
interface ReceiptState { nsu: string; whatsappUrl: string }
const EMPTY: FormState = { name: "", email: "", type: TYPES[0], msg: "" };

function formatTicketMessage(form: FormState, nsu: string): string {
  return [
    `Olá, Vinicius! Abri um chamado pelo portfólio (NSU ${nsu}).`,
    "",
    `*Nome:* ${form.name.trim()}`,
    `*E-mail:* ${form.email.trim()}`,
    `*Tipo de projeto:* ${form.type}`,
    `*Mensagem:* ${form.msg.trim()}`,
  ].join("\n");
}

function useClock(): string {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<ReceiptState | null>(null);
  const lastField = useRef<keyof FormState>("msg");
  const clock = useClock();

  const set = (k: keyof FormState) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return setError("Informe seu nome para abrir o chamado.");
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) return setError("Confira o e-mail: ele precisa ter @ e domínio.");
    if (form.msg.trim().length < 10) return setError("Descreva o projeto em pelo menos uma frase.");
    setError("");
    const nsu = String(Math.floor(100000 + Math.random() * 899999));
    const whatsappUrl = buildWhatsAppUrl(formatTicketMessage(form, nsu));
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setReceipt({ nsu, whatsappUrl });
  };

  const reset = () => { setForm(EMPTY); setError(""); setReceipt(null); };

  const backspace = () => {
    const k = lastField.current === "type" ? "msg" : lastField.current;
    setForm((f) => ({ ...f, [k]: f[k].slice(0, -1) }));
    document.getElementById(`f-${k}`)?.focus();
  };

  return (
    <div className="wrap contact">
      <div>
        <span className="eyebrow">Terminal de atendimento</span>
        <h2 className="mt-s">Tem um sistema <em>travando</em> a fila?</h2>
        <p className="sub-copy">Integração fiscal, PDV, impressão ou um legado que ninguém quer abrir. Conte o problema e eu respondo em até um dia útil.</p>
        <div className="channels">
          {contacts.map((c) => (
            <div className="channel" key={c.label}>
              <div className="who"><span className="eyebrow">{c.label}</span><span>{c.value}</span></div>
              <a
                className="copy"
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {c.actionLabel}
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="tef">
        <div className="screen">
          {receipt ? (
            <div className="slip">
              <div className="screen-top"><span>TEF · Comprovante</span><span>NSU {receipt.nsu}</span></div>
              <div className="ok">✓ CHAMADO PRONTO NO WHATSAPP</div>
              <br />
              CLIENTE ..... {form.name.trim()}<br />
              E-MAIL ...... {form.email.trim()}<br />
              TIPO ........ {form.type}
              <div className="note">O WhatsApp foi aberto com os dados do chamado. Caso o navegador tenha bloqueado a aba, clique abaixo.</div>
              <div className="slip-actions">
                <a className="copy done" href={receipt.whatsappUrl} target="_blank" rel="noopener noreferrer">Abrir no WhatsApp ↗</a>
                <button type="button" className="copy" onClick={reset}>Novo chamado</button>
              </div>
            </div>
          ) : (
            <form id="tef-form" onSubmit={submit} noValidate>
              <div className="screen-top"><span>TEF · Novo chamado</span><span>{clock}</span></div>
              <div className="field">
                <label htmlFor="f-name">Seu nome</label>
                <input id="f-name" autoComplete="name" placeholder="Maria Souza" value={form.name} onChange={set("name")} onFocus={() => (lastField.current = "name")} />
              </div>
              <div className="field">
                <label htmlFor="f-email">E-mail</label>
                <input id="f-email" type="email" autoComplete="email" placeholder="maria@empresa.com.br" value={form.email} onChange={set("email")} onFocus={() => (lastField.current = "email")} />
              </div>
              <div className="field">
                <label htmlFor="f-type">Tipo de projeto</label>
                <select id="f-type" value={form.type} onChange={set("type")} onFocus={() => (lastField.current = "type")}>
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-msg">Mensagem</label>
                <textarea id="f-msg" placeholder="Nosso caixa trava na hora de emitir a NFC-e..." value={form.msg} onChange={set("msg")} onFocus={() => (lastField.current = "msg")} />
              </div>
              <div className="err" role="alert">{error}</div>
            </form>
          )}
        </div>
        <div className="tef-keys">
          <button type="button" className="x" onClick={reset}>ANULA</button>
          <button type="button" className="c" onClick={backspace} disabled={!!receipt}>CORRIGE</button>
          <button type="submit" className="g" form="tef-form" disabled={!!receipt}>ENTRA ↵</button>
        </div>
      </div>
    </div>
  );
}
