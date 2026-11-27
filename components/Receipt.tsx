// Cupom impresso do hero. Server Component: o código de barras é gerado
// de forma determinística, então renderiza igual no servidor e no cliente.

const items: [string, string, string?][] = [
  ["01 NEXT.JS / TYPESCRIPT", "1 UN 9,2", "App Router, RSC, tipagem ponta a ponta"],
  ["02 PHP / LARAVEL / ADIANTI", "1 UN 9,8"],
  ["03 JAVA / SPRING BOOT", "1 UN 9,1", "APIs REST, JSP, Servlets"],
  ["04 ORACLE PL/SQL + MYSQL", "1 UN 8,9"],
  ["05 NFC-e · NFS-e · ICMS/ST", "1 UN 9,4"],
  ["06 INTEGRAÇÃO TEF", "1 UN 9,0"],
  ["07 IMPRESSÃO TÉRMICA", "1 UN 9,6", "ESC/POS, Bluetooth, silent print"],
  ["08 MIGRAÇÃO LEGADO", "1 UN 9,3", "Clipper / Fivewin → web"],
];

function barcode(): number[] {
  let seed = 7;
  const out: number[] = [];
  for (let i = 0; i < 58; i++) {
    seed = (seed * 9301 + 49297) % 233280;
    out.push(1 + Math.floor((seed / 233280) * 3));
  }
  return out;
}

export default function Receipt() {
  return (
    <div className="receipt-holder" aria-label="Cupom de competências">
      <div className="printer-slot" aria-hidden="true" />
      <div className="receipt">
        <div className="c big">VINICIUS SANTOS</div>
        <div className="c">DEV WEB &amp; BACKEND · CNPJ 57.559.380/0001-16</div>
        <div className="c">JOÃO PESSOA · PB · BRASIL</div>
        <hr />
        <div className="c">CUPOM DE COMPETÊNCIAS · NÃO É DOC. FISCAL</div>
        <hr />
        <div className="row"><span>#  ITEM</span><span>QTD  VL.</span></div>
        {items.map(([item, qty, sub]) => (
          <div key={item}>
            <div className="row"><span>{item}</span><span>{qty}</span></div>
            {sub && <div className="sub">{sub}</div>}
          </div>
        ))}
        <hr />
        <div className="row total"><span>TOTAL DE ANOS NO CÓDIGO</span><span>07</span></div>
        <div className="row"><span>REPOSITÓRIOS NO GITHUB</span><span>32</span></div>
        <div className="row"><span>SISTEMAS VIA SOLUTIONS</span><span>08</span></div>
        <div className="row"><span>FORMA DE PAGTO</span><span>CAFÉ ☕</span></div>
        <hr />
        <div className="c">OBRIGADO PELA VISITA. VOLTE SEMPRE.</div>
        <div className="barcode" aria-hidden="true">
          {barcode().map((w, i) => (
            <i key={i} style={{ flex: w }} className={i % 2 ? "s" : undefined} />
          ))}
        </div>
        <div className="c ean">7 891234 567895</div>
        <div className="c"><span className="stampmark">APROVADO</span></div>
      </div>
    </div>
  );
}
