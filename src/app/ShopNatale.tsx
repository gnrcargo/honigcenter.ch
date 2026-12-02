"use client";

import { useMemo, useState } from "react";

// ============================================================
// LISTINO HONIGCENTER (listino ufficiale di Mehmet, valido dal 23.10.2020)
// Miele 1 kg CHF 25 → vasetto 500 g CHF 12.50. Consegna gratis da CHF 70 (sotto: CHF 9).
// Per cambiare un prezzo: modificare SOLO queste liste.
// ============================================================
const WHATSAPP = "41786571066";
const TWINT_NUMERO = "078 657 10 66"; // TWINT privato di Mehmet
const SPEDIZIONE_CHF = 9; // Posta Svizzera, pacco (ordini sotto CHF 70)
const SPEDIZIONE_GRATIS_DA = 70; // regola di Mehmet 2/12: consegna gratis da CHF 70

type Prodotto = {
  id: string;
  nome: string;
  nomeDe: string;
  desc: string;
  prezzo: number;
  img?: string;
  emoji?: string;
  badge?: string;
  contenuto?: string[];
};

const MIELE: Prodotto[] = [
  {
    id: "miele-500",
    nome: "Miele · vasetto 500 g",
    nomeDe: "Honig · 500 g",
    desc: "Il miele delle nostre arnie, estratto e puro. Il formato perfetto da tenere in cucina o da regalare.",
    prezzo: 12.5,
    img: "/images/vasetti_miele.jpg",
    badge: "Offerta Natale",
  },
  {
    id: "miele-1kg",
    nome: "Miele · 1 kg",
    nomeDe: "Honig · 1 kg",
    desc: "Miele estratto (Süzme Bal), per chi ne usa tanto: colazione, tè, dolci.",
    prezzo: 25,
    img: "/images/favi_vasetti.jpg",
  },
  {
    id: "miele-favo-1kg",
    nome: "Miele in favo · 1 kg",
    nomeDe: "Wabenhonig · 1 kg",
    desc: "Il favo intero in scatola (Kutulanmış Bal), come esce dall'arnia. Si mangia anche la cera.",
    prezzo: 25,
    img: "/images/api_telaio.jpg",
  },
  {
    id: "miele-polline-1kg",
    nome: "Miele con polline · 1 kg",
    nomeDe: "Honig mit Pollen · 1 kg",
    desc: "Miele arricchito con polline (Polenli Bal): una carica di energia naturale per l'inverno.",
    prezzo: 30,
    img: "/images/honey_macro.png",
  },
  {
    id: "miele-favo-3kg",
    nome: "Miele in favo · 3 kg",
    nomeDe: "Wabenhonig · 3 kg",
    desc: "Il favo grande (Petekli), per famiglie numerose e veri appassionati.",
    prezzo: 75,
    img: "/images/apiario_natura.jpg",
  },
];

const ALTRI: Prodotto[] = [
  { id: "pistacchi", nome: "Pistacchi di Antep · 1 kg", nomeDe: "Antep-Pistazien", desc: "Antep Fıstığı", prezzo: 22, emoji: "🥜" },
  { id: "nocciole", nome: "Nocciole tostate · 1 kg", nomeDe: "Geröstete Haselnüsse", desc: "Kavrulmuş Fındık", prezzo: 23, emoji: "🌰" },
  { id: "albicocche", nome: "Albicocche secche di Malatya · 1 kg", nomeDe: "Getrocknete Aprikosen", desc: "Malatya Kayısısı", prezzo: 20, emoji: "🍑" },
  { id: "formaggio", nome: "Formaggio ticinese · 1 kg", nomeDe: "Tessiner Käse", desc: "Tessiner peynir", prezzo: 25, emoji: "🧀" },
  { id: "olio", nome: "Olio d'oliva di Hatay · 3 lt", nomeDe: "Olivenöl", desc: "Hatay Zeytinyağı", prezzo: 35, emoji: "🫒" },
  { id: "salsa", nome: "Salsa per la pasta di Hatay · 1 kg", nomeDe: "Pastasauce", desc: "Hatay Salça", prezzo: 15, emoji: "🍅" },
  { id: "pepe", nome: "Pepe piccante di Maraş · 1 kg", nomeDe: "Scharfer Pfeffer", desc: "Maraş Pul Biberi", prezzo: 20, emoji: "🌶️" },
  { id: "idromiele", nome: "Idromiele · 70 cl", nomeDe: "Met", desc: "Ballı Alkol", prezzo: 17, emoji: "🍯" },
  { id: "crema-mani", nome: "Crema per le mani alle api · 1 pz", nomeDe: "Handcreme", desc: "Arı El Kremi", prezzo: 12, emoji: "🐝" },
  { id: "propoli", nome: "Propoli · 1 pz", nomeDe: "Propolis", desc: "Difese naturali per l'inverno", prezzo: 6, emoji: "💧" },
];

const CESTI: Prodotto[] = [
  {
    id: "cesto-pensiero",
    nome: "Pensiero di Natale",
    nomeDe: "Kleines Weihnachtsgeschenk",
    desc: "Il regalo piccolo che fa sempre bella figura: per colleghi, maestre, vicini.",
    prezzo: 19,
    img: "/images/confezione_regalo.jpg",
    contenuto: ["1 vasetto miele 500 g", "1 tè invernale Antep Gourmet 100 g", "Confezione regalo con nastro"],
  },
  {
    id: "cesto-classico",
    nome: "Cesto Natale Classico",
    nomeDe: "Weihnachtskorb Klassik",
    desc: "Miele e tè d'inverno: il calore delle feste in una cassetta di legno.",
    prezzo: 35,
    img: "/images/cesto_natale.jpg",
    badge: "Il preferito",
    contenuto: ["Miele 1 kg (2 vasetti da 500 g)", "1 tè invernale Antep Gourmet 100 g", "Dolcetti al miele", "Cassetta in legno decorata"],
  },
  {
    id: "cesto-gourmet",
    nome: "Cesto Gourmet delle Feste",
    nomeDe: "Gourmet-Festkorb",
    desc: "Il regalo grande: miele, pistacchi di Antep, albicocche di Malatya e due tè Antep Gourmet.",
    prezzo: 59,
    img: "/images/cesto_gourmet_collage.jpg",
    contenuto: [
      "Miele 1 kg (2 vasetti da 500 g)",
      "Pistacchi di Antep e albicocche secche di Malatya",
      "2 tè Antep Gourmet (invernale + a scelta)",
      "Cassetta in legno decorata",
    ],
  },
  {
    id: "cesto-natura-ticino",
    nome: "Cesto Natura Ticino",
    nomeDe: "Tessiner Naturkorb",
    desc: "Il nostro cesto storico, tutto dalla natura: miele, olio, salame e formaggio ticinese.",
    prezzo: 65,
    img: "/images/lifestyle_breakfast.png",
    contenuto: [
      "Miele di acacia 250 g + miele millefiori 250 g",
      "Olio d'oliva extravergine 500 ml",
      "Salame ticinese 150 g + formaggio ticinese 250 g",
      "Crema per le mani 50 g + propoli 10 ml",
      "Cesto in vimini",
    ],
  },
  // varianti nuove (2/12/2026)
  {
    id: "cesto-duo-te",
    nome: "Duo Tè d'Inverno",
    nomeDe: "Wintertee-Duo",
    desc: "Per chi ama le sere al caldo: un vasetto di miele e due tè da scoprire.",
    prezzo: 24,
    img: "/images/te_antep_inverno.jpg",
    badge: "Novità",
    contenuto: ["1 vasetto miele 500 g", "2 tè Antep Gourmet 100 g (invernale + a scelta)", "Confezione regalo con nastro"],
  },
  {
    id: "cesto-benessere",
    nome: "Cesto Benessere",
    nomeDe: "Wohlfühlkorb",
    desc: "Tutto ciò che le api danno per l'inverno: miele, propoli e cera per le mani.",
    prezzo: 34,
    img: "/images/honey_macro.png",
    badge: "Novità",
    contenuto: ["1 vasetto miele 500 g", "1 tè invernale Antep Gourmet 100 g", "Propoli 10 ml", "Crema per le mani 50 g", "Cassetta in legno"],
  },
  {
    id: "cesto-sapori-antep",
    nome: "Sapori di Antep",
    nomeDe: "Aromen aus Antep",
    desc: "Il Ticino incontra Gaziantep: miele delle nostre api, pistacchi e tè.",
    prezzo: 42,
    img: "/images/te_antep_gruppo.jpg",
    badge: "Novità",
    contenuto: ["1 vasetto miele 500 g", "Pistacchi di Antep", "2 tè Antep Gourmet 100 g", "Cassetta in legno decorata"],
  },
  {
    id: "cesto-favo-te",
    nome: "Cesto Favo & Tè",
    nomeDe: "Wabenhonig & Tee",
    desc: "Il miele come esce dall'arnia: un favo intero da tagliare a tavola, con tè e nocciole.",
    prezzo: 52,
    img: "/images/favo_scatola.jpg",
    badge: "Novità",
    contenuto: ["Miele in favo 1 kg", "1 tè invernale Antep Gourmet 100 g", "Nocciole", "Cassetta in legno decorata"],
  },
  {
    id: "cesto-famiglia",
    nome: "Grande Cesto Famiglia",
    nomeDe: "Grosser Familienkorb",
    desc: "Per tutta la famiglia o per il cliente più importante: due chili di miele e il meglio della dispensa.",
    prezzo: 125,
    img: "/images/hero_premium.png",
    badge: "Novità",
    contenuto: [
      "Miele 1 kg + miele in favo 1 kg",
      "Pistacchi, nocciole e albicocche secche",
      "2 tè Antep Gourmet 100 g",
      "Idromiele",
      "Grande cesto in vimini",
    ],
  },
];

const TUTTI = [...MIELE, ...CESTI, ...ALTRI];

function chf(n: number) {
  return `CHF ${n.toFixed(2)}`;
}

function nuovoNumeroOrdine() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const gg = String(d.getDate()).padStart(2, "0");
  const rnd = Math.floor(100 + Math.random() * 900);
  return `HC-${gg}${mm}-${rnd}`;
}

export default function ShopNatale() {
  const [carrello, setCarrello] = useState<Record<string, number>>({});
  const [consegna, setConsegna] = useState<"spedizione" | "ritiro">("spedizione");
  const [nome, setNome] = useState("");
  const [telefono, setTelefono] = useState("");
  const [indirizzo, setIndirizzo] = useState("");
  const [note, setNote] = useState("");
  const [ordine, setOrdine] = useState<{ numero: string; totale: number } | null>(null);
  const [copiato, setCopiato] = useState(false);

  const righe = useMemo(
    () => TUTTI.filter((p) => (carrello[p.id] || 0) > 0).map((p) => ({ p, q: carrello[p.id] })),
    [carrello]
  );
  const subtotale = righe.reduce((s, r) => s + r.p.prezzo * r.q, 0);
  const spedizione =
    consegna === "ritiro" || subtotale === 0 || (SPEDIZIONE_GRATIS_DA > 0 && subtotale >= SPEDIZIONE_GRATIS_DA)
      ? 0
      : SPEDIZIONE_CHF;
  const totale = subtotale + spedizione;
  const pezzi = righe.reduce((s, r) => s + r.q, 0);

  const cambia = (id: string, delta: number) =>
    setCarrello((c) => {
      const q = Math.max(0, Math.min(99, (c[id] || 0) + delta));
      return { ...c, [id]: q };
    });

  const mancaIndirizzo = consegna === "spedizione" && indirizzo.trim().length < 8;
  const puoiOrdinare = righe.length > 0 && nome.trim().length > 1 && telefono.trim().length > 5 && !mancaIndirizzo;

  const inviaOrdine = () => {
    if (!puoiOrdinare) return;
    const numero = nuovoNumeroOrdine();
    const lista = righe.map((r) => `• ${r.q} × ${r.p.nome} = ${chf(r.p.prezzo * r.q)}`).join("\n");
    const msg =
      `Ciao Mehmet! Nuovo ordine ${numero}\n\n${lista}\n` +
      (spedizione ? `Spedizione: ${chf(spedizione)}\n` : "") +
      `TOTALE: ${chf(totale)}\n\n` +
      `Nome: ${nome.trim()}\nTelefono: ${telefono.trim()}\n` +
      (consegna === "spedizione" ? `Spedire a: ${indirizzo.trim()}\n` : `Ritiro a Canobbio\n`) +
      (note.trim() ? `Note: ${note.trim()}\n` : "") +
      `\nPago con TWINT al ${TWINT_NUMERO} (riferimento ${numero}).`;
    // da quale annuncio arriva il cliente (link con ?utm_source=meta&utm_content=01)
    const qs = new URLSearchParams(window.location.search);
    const fonte = [qs.get("utm_source"), qs.get("utm_content")].filter(Boolean).join("-");
    const msgFinale = fonte ? `${msg}\n(da: ${fonte})` : msg;
    setOrdine({ numero, totale });
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msgFinale)}`, "_blank", "noopener,noreferrer");
  };

  const copiaNumero = async () => {
    try {
      await navigator.clipboard.writeText(TWINT_NUMERO.replace(/\s/g, ""));
      setCopiato(true);
      setTimeout(() => setCopiato(false), 2000);
    } catch {
      /* il numero resta visibile */
    }
  };

  const scheda = (p: Prodotto) => {
    const q = carrello[p.id] || 0;
    return (
      <div key={p.id} className="hc-card">
        {p.img ? (
          <div className="hc-card-img">
            <img src={p.img} alt={p.nome} loading="lazy" />
            {p.badge && <span className="hc-badge">{p.badge}</span>}
          </div>
        ) : (
          <div className="hc-card-emoji" aria-hidden="true">{p.emoji}</div>
        )}
        <h3 className="hc-card-title">{p.nome}</h3>
        <p className="hc-card-de">{p.nomeDe}</p>
        <p className="hc-card-desc">{p.desc}</p>
        {p.contenuto && (
          <ul className="hc-card-list">
            {p.contenuto.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        )}
        <div className="hc-card-foot">
          <span className="hc-price">{chf(p.prezzo)}</span>
          {q === 0 ? (
            <button className="btn btn-primary btn-sm" onClick={() => cambia(p.id, 1)}>
              Aggiungi
            </button>
          ) : (
            <div className="hc-qty" aria-label={`Quantità ${p.nome}`}>
              <button onClick={() => cambia(p.id, -1)} aria-label="Togli uno">−</button>
              <span>{q}</span>
              <button onClick={() => cambia(p.id, 1)} aria-label="Aggiungi uno">+</button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* CESTI DI NATALE */}
      <section id="natale" className="section-padding hc-natale">
        <div className="container">
          <div className="hc-head">
            <span className="hc-pill">🎄 Natale 2026 · ordini fino al 20 dicembre</span>
            <h2 className="hc-h2">
              Cesti di Natale <span className="text-gradient">miele &amp; tè</span>
            </h2>
            <p className="hc-sub">
              Il miele delle nostre api ticinesi insieme ai tè naturali <strong>Antep Gourmet</strong>. Un regalo
              vero, fatto a mano, che racconta una storia.
            </p>
          </div>
          <div className="hc-grid">{CESTI.map(scheda)}</div>
          <div className="hc-aziende">
            <div>
              <h3>Regali aziendali</h3>
              <p>
                Cesti per clienti e collaboratori, anche con il vostro biglietto. Da 10 cesti prezzo speciale e
                consegna in tutto il Ticino.
              </p>
            </div>
            <a
              className="btn btn-primary"
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                "Ciao Mehmet, vorrei un'offerta per cesti di Natale aziendali. Quantità circa: "
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chiedi un&apos;offerta
            </a>
          </div>
        </div>
      </section>

      {/* SHOP MIELE */}
      <section id="shop" className="section-padding" style={{ background: "var(--honey-light)" }}>
        <div className="container">
          <div className="hc-head">
            <h2 className="hc-h2">
              Il Nostro <span className="text-gradient">Miele</span>
            </h2>
            <p className="hc-sub">
              Miele delle nostre arnie: vasetto da 500 g, 1 kg, favo e miele con polline.{" "}
              <strong>Consegna gratis da CHF 70</strong> (sotto CHF 9): nel Luganese a domicilio in giornata, in tutta la Svizzera
              entro 3 giorni lavorativi. Oppure ritiro a Canobbio. Pagamento con TWINT.
            </p>
          </div>
          <div className="hc-grid">{MIELE.map(scheda)}</div>

          <div className="hc-head" style={{ margin: "80px 0 40px" }}>
            <h2 className="hc-h2" style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>
              Anche nella nostra <span className="text-gradient">dispensa</span>
            </h2>
            <p className="hc-sub">Specialità scelte da noi: perfette da aggiungere a un cesto o da regalare.</p>
          </div>
          <div className="hc-grid hc-grid-sm">{ALTRI.map(scheda)}</div>
        </div>
      </section>

      {/* ORDINE + TWINT */}
      <section id="ordine" className="section-padding" style={{ background: "#fff" }}>
        <div className="container hc-order-wrap">
          <div className="hc-order">
            <h2 className="hc-h2" style={{ fontSize: "2.2rem" }}>Il tuo ordine</h2>

            {righe.length === 0 ? (
              <p className="hc-empty">
                Il carrello è vuoto. Scegli un <a href="#natale">cesto di Natale</a> o un{" "}
                <a href="#shop">vasetto di miele</a>.
              </p>
            ) : (
              <>
                <ul className="hc-lines">
                  {righe.map((r) => (
                    <li key={r.p.id}>
                      <span>
                        {r.q} × {r.p.nome}
                      </span>
                      <span className="hc-line-right">
                        <span>{chf(r.p.prezzo * r.q)}</span>
                        <span className="hc-qty hc-qty-sm">
                          <button onClick={() => cambia(r.p.id, -1)} aria-label="Togli uno">−</button>
                          <button onClick={() => cambia(r.p.id, 1)} aria-label="Aggiungi uno">+</button>
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="hc-toggle" role="radiogroup" aria-label="Consegna">
                  <button
                    className={consegna === "spedizione" ? "on" : ""}
                    onClick={() => setConsegna("spedizione")}
                    role="radio"
                    aria-checked={consegna === "spedizione"}
                  >
                    📦 Spedizione
                  </button>
                  <button
                    className={consegna === "ritiro" ? "on" : ""}
                    onClick={() => setConsegna("ritiro")}
                    role="radio"
                    aria-checked={consegna === "ritiro"}
                  >
                    🏡 Ritiro a Canobbio
                  </button>
                </div>

                <div className="hc-totals">
                  <div>
                    <span>Subtotale</span>
                    <span>{chf(subtotale)}</span>
                  </div>
                  <div>
                    <span>Spedizione</span>
                    <span>{spedizione ? chf(spedizione) : "gratis"}</span>
                  </div>
                  {consegna === "spedizione" && SPEDIZIONE_CHF > 0 && subtotale < SPEDIZIONE_GRATIS_DA && (
                    <p className="hc-hint">
                      Mancano {chf(SPEDIZIONE_GRATIS_DA - subtotale)} per la spedizione gratuita.
                    </p>
                  )}
                  <div className="hc-total">
                    <span>Totale</span>
                    <span>{chf(totale)}</span>
                  </div>
                </div>

                <div className="hc-form">
                  <label>
                    Nome e cognome
                    <input value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" />
                  </label>
                  <label>
                    Telefono
                    <input
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value)}
                      autoComplete="tel"
                      inputMode="tel"
                    />
                  </label>
                  {consegna === "spedizione" && (
                    <label>
                      Indirizzo di spedizione
                      <input
                        value={indirizzo}
                        onChange={(e) => setIndirizzo(e.target.value)}
                        autoComplete="street-address"
                        placeholder="Via, numero, NPA, località"
                      />
                    </label>
                  )}
                  <label>
                    Note <span className="hc-opt">(facoltativo)</span>
                    <input
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Es. biglietto di auguri, tè a scelta per il cesto gourmet…"
                    />
                  </label>
                </div>

                <button className="btn btn-primary hc-send" onClick={inviaOrdine} disabled={!puoiOrdinare}>
                  Invia ordine su WhatsApp · {chf(totale)}
                </button>
                {!puoiOrdinare && (
                  <p className="hc-hint" style={{ textAlign: "center" }}>
                    Compila nome, telefono{consegna === "spedizione" ? " e indirizzo" : ""} per ordinare.
                  </p>
                )}
              </>
            )}
          </div>

          <aside className="hc-twint">
            <div className="hc-twint-logo">TWINT</div>
            <h3>Paga con TWINT</h3>
            <ol>
              <li>Invia l&apos;ordine (si apre WhatsApp con il riepilogo).</li>
              <li>
                Nell&apos;app TWINT manda l&apos;importo al numero
                <button className="hc-twint-num" onClick={copiaNumero} title="Copia il numero">
                  {TWINT_NUMERO} {copiato ? "✓ copiato" : "⧉"}
                </button>
              </li>
              <li>Nel messaggio TWINT scrivi il numero d&apos;ordine.</li>
              <li>Consegna gratis da CHF 70: nel Luganese in giornata, in Svizzera entro 3 giorni lavorativi.</li>
            </ol>
            {ordine && (
              <div className="hc-done">
                <p>Ordine <strong>{ordine.numero}</strong></p>
                <p>
                  Da pagare: <strong>{chf(ordine.totale)}</strong>
                </p>
                <p>TWINT al {TWINT_NUMERO}</p>
                <p className="hc-hint" style={{ color: "inherit" }}>
                  Grazie! Ti confermiamo l&apos;ordine su WhatsApp.
                </p>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* barra carrello mobile */}
      {pezzi > 0 && !ordine && (
        <a href="#ordine" className="hc-cartbar">
          🛒 {pezzi} {pezzi === 1 ? "articolo" : "articoli"} · {chf(totale)} → Ordina
        </a>
      )}
    </>
  );
}
