"use client";

import { useState } from "react";
import { stack } from "@/data/portfolio";

const fkey = (i: number) => `F${String(i + 1).padStart(2, "0")}`;

function keyClass(i: number): string {
  if (i === 9) return "key ok";
  if (i === 11) return "key cancel";
  if (i % 4 === 3) return "key fn";
  return "key";
}

export default function StackKeypad() {
  const [active, setActive] = useState(0);
  const s = stack[active];

  return (
    <div className="device">
      <div className="lcd" aria-live="polite">
        <div className="k"><span>{s.category}</span><span>{fkey(active)} · {s.level}/10</span></div>
        <div className="v">{s.name}</div>
        <div className="d">{s.detail}</div>
        <div className="meter">
          {Array.from({ length: 10 }, (_, j) => <b key={j} className={j < s.level ? "on" : undefined} />)}
        </div>
      </div>
      <div className="keys">
        {stack.map((k, i) => (
          <button key={k.name} id={`key-${i}`} type="button" className={keyClass(i)} aria-pressed={active === i} onClick={() => setActive(i)}>
            {k.name}<small>{fkey(i)}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
