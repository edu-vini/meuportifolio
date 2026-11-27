"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { contacts } from "@/data/portfolio";

const TYPES = [
  "Integração fiscal (NFC-e / NFS-e)",
  "PDV ou ERP sob medida",
  "Impressão térmica / hardware",
  "Migração de sistema legado",
  "Front-end em Next.js",
  "API REST",
];

interface FormState { name: string; email: string; type: string; msg: string }
const EMPTY: FormState = { name: "", email: "", type: TYPES[0], msg: "" };

function CopyButton({ value }: { value: string }) {
  const [label, setLabel] = useState("Copiar");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setLabel("Copiado");
    } catch {
      setLabel("Selecione o texto");
    }
    setTimeout(() => setLabel("Copiar"), 1600);
  };
  return (
    <button type="button" className={`copy${label === "Copiado" ? " done" : ""}`} onClick={copy}>{label}</button>
  );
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
  const [receipt, setReceipt] = useState<{ nsu: string } | null>(null);
  const lastField = useRef<keyof FormState>("msg");
  const clock = useClock();

  const set = (k: keyof FormState) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return setError("Informe seu nome para abrir o chamado.");
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) return setError("Confira o e-mail: ele precisa ter @ e domínio.");
    if (form.msg.trim().length < 10) return setError("Descreva o projeto em pelo menos uma frase.");
    setError("");
    setReceipt({ nsu: String(Math.floor(100000 + Math.random() * 899999)) });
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
              <CopyButton value={c.value} />
            </div>
          ))}
        </div>
      </div>

      <div className="tef">
        <div className="screen">
          {receipt ? (
            <div className="slip">
              <div className="screen-top"><span>TEF · Comprovante</span><span>NSU {receipt.nsu}</span></div>
              <div className="ok">✓ CHAMADO REGISTRADO</div>
              <br />
              CLIENTE ..... {form.name}<br />
              E-MAIL ...... {form.email}<br />
              TIPO ........ {form.type}
              <div className="note">Esta é uma demonstração: nenhuma mensagem foi enviada. Use os contatos ao lado.</div>
              <br />
              <button type="button" className="copy" onClick={reset}>Novo chamado</button>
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
