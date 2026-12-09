import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Apple, Carrot, Broccoli, Strawberry, Fish, Cheese,
  Star, Heart, ChatBot, Plate, Trophy,
} from "@/components/Foods";

/* ---------- Reveal on scroll ---------- */
function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${inView ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ---------- Nav ---------- */
function Nav({ onTry }: { onTry: () => void }) {
  const [shrink, setShrink] = useState(false);
  useEffect(() => {
    const onScroll = () => setShrink(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    { href: "#fonctionnalites", label: "Le jeu" },
    { href: "#assistant", label: "Assistant IA" },
    { href: "#parents", label: "Parents" },
  ];
  return (
    <header className="fixed top-3 left-0 right-0 z-40 flex justify-center px-3">
      <nav
        className={`nav-shell ${shrink ? "shrink" : ""} sticker flex items-center gap-2 sm:gap-5 px-4 sm:px-6 py-2.5 !rounded-full`}
        aria-label="Navigation principale"
      >
        <a href="#top" className="flex items-center gap-2 font-display font-bold text-lg" aria-label="NutriQuest — retour en haut">
          <Apple className="w-7 h-7" />
          <span>NutriQuest</span>
        </a>
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-1.5 rounded-full font-semibold text-sm hover:bg-[var(--mint)] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
        <button type="button" onClick={onTry} className="btn btn-primary !py-2 !px-4 !text-sm">
          Essayer <span className="btn-arrow" aria-hidden="true">→</span>
        </button>
      </nav>
    </header>
  );
}

/* ---------- Phone mockup (game screen) ---------- */
function PhoneMockup() {
  const foods = [
    { icon: <Apple className="w-9 h-9" />, ok: true },
    { icon: <Cheese className="w-9 h-9" />, ok: true },
    { icon: <Strawberry className="w-9 h-9" />, ok: true },
    { icon: <Fish className="w-9 h-9" />, ok: false },
  ];
  return (
    <div className="sticker !rounded-[2.2rem] w-[270px] sm:w-[300px] p-3 bg-white rotate-2">
      <div className="rounded-[1.6rem] border-[3px] border-[var(--green)] overflow-hidden" style={{ background: "var(--cream)" }}>
        {/* status bar */}
        <div className="flex items-center justify-between px-4 py-2.5" style={{ background: "var(--mint)" }}>
          <span className="font-display font-bold text-sm">NutriQuest</span>
          <div className="flex gap-1">
            <Heart className="w-4 h-4" /><Heart className="w-4 h-4" /><Heart className="w-4 h-4" />
          </div>
        </div>
        <div className="p-4">
          <p className="font-script text-xl leading-none mb-1" style={{ color: "var(--coral)" }}>Défi du jour</p>
          <p className="font-display font-semibold text-lg leading-tight">Compose ton goûter équilibré !</p>
          <div className="grid grid-cols-2 gap-2.5 mt-3">
            {foods.map((f, i) => (
              <div
                key={i}
                className="relative flex items-center justify-center rounded-2xl border-[3px] border-[var(--green)] py-3"
                style={{ background: i % 2 ? "var(--blue)" : "#fff" }}
              >
                {f.icon}
                {f.ok && (
                  <span
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full border-[2.5px] border-[var(--green)] flex items-center justify-center text-[11px] font-extrabold"
                    style={{ background: "var(--mint)" }}
                    aria-hidden="true"
                  >✓</span>
                )}
              </div>
            ))}
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-xs font-bold mb-1">
              <span>Score</span><span>750 pts</span>
            </div>
            <div className="h-3.5 rounded-full border-[2.5px] border-[var(--green)] overflow-hidden bg-white">
              <div className="h-full w-3/4 rounded-full" style={{ background: "var(--coral)" }} />
            </div>
          </div>
          <div className="mt-3.5 rounded-2xl border-[3px] border-[var(--green)] py-2.5 text-center font-display font-semibold" style={{ background: "var(--yellow)" }}>
            Valider mon goûter
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero({ onTry }: { onTry: () => void }) {
  return (
    <section id="top" className="relative min-h-[100dvh] flex items-center overflow-hidden" style={{ background: "var(--mint)" }}>
      {/* floating food stickers */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="floaty absolute top-[16%] left-[6%]" style={{ "--rot": "-10deg", "--delay": "0s" } as React.CSSProperties}><Carrot className="w-14 sm:w-20" /></div>
        <div className="floaty absolute top-[12%] right-[10%]" style={{ "--rot": "8deg", "--delay": ".6s" } as React.CSSProperties}><Strawberry className="w-12 sm:w-16" /></div>
        <div className="floaty absolute bottom-[18%] left-[10%]" style={{ "--rot": "6deg", "--delay": "1.1s" } as React.CSSProperties}><Broccoli className="w-14 sm:w-20" /></div>
        <div className="floaty absolute top-[42%] right-[4%] hidden sm:block" style={{ "--rot": "-7deg", "--delay": ".3s" } as React.CSSProperties}><Fish className="w-20" /></div>
        <div className="floaty absolute bottom-[10%] right-[26%] hidden md:block" style={{ "--rot": "10deg", "--delay": ".9s" } as React.CSSProperties}><Star className="w-12" /></div>
        <div className="floaty absolute top-[60%] left-[38%] hidden lg:block" style={{ "--rot": "-5deg", "--delay": "1.4s" } as React.CSSProperties}><Cheese className="w-16" /></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 pt-28 pb-16 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
        <div className="text-center lg:text-left">
          <Reveal>
            <p className="font-script text-2xl sm:text-4xl -rotate-2 inline-block max-w-full" style={{ color: "var(--coral)" }}>
              pour les petits héros du quotidien
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display font-bold uppercase leading-[0.95] tracking-tight text-[13.5vw] sm:text-6xl lg:text-7xl mt-2">
              Manger sain devient un <span className="inline-block px-3 rounded-2xl border-[3px] border-[var(--green)] -rotate-1" style={{ background: "var(--yellow)" }}>jeu</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-lg max-w-[52ch] mx-auto lg:mx-0 font-semibold">
              NutriQuest est le jeu éducatif qui apprend aux enfants diabétiques à reconnaître les aliments,
              composer des repas équilibrés et poser toutes leurs questions à un assistant bienveillant.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
              <button type="button" onClick={onTry} className="btn btn-primary">
                Découvrir le jeu <span className="btn-arrow" aria-hidden="true">→</span>
              </button>
              <a href="#parents" className="btn btn-secondary">
                Pour les parents <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <div className="mt-8 flex flex-wrap gap-2 justify-center lg:justify-start text-sm font-bold">
              {["7 à 12 ans", "Infos validées par des pros de santé", "100% ludique"].map((t) => (
                <span key={t} className="px-3.5 py-1.5 rounded-full border-[2.5px] border-[var(--green)] bg-white">{t}</span>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={250} className="flex justify-center">
          <PhoneMockup />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Marquee ---------- */
function Marquee() {
  const items = ["Reconnaître les aliments", "Composer des repas", "Gagner des étoiles", "Poser des questions", "Grandir en confiance"];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden py-2" aria-hidden="true">
      <div className="py-4 border-y-[3px] border-[var(--green)] overflow-hidden -rotate-1 w-[104%] -ml-[2%]" style={{ background: "var(--coral)" }}>
        <div className="marquee-track gap-8">
          {row.map((t, i) => (
            <span key={i} className="flex items-center gap-8 font-display font-semibold text-white text-lg whitespace-nowrap">
              {t} <Star className="w-5 h-5 inline" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Features ---------- */
const FEATURES = [
  {
    icon: <Trophy className="w-14 h-14" />,
    bg: "var(--yellow)",
    title: "Des défis rigolos",
    text: "Reconnaître les aliments, deviner ceux qui conviennent, relever des missions quotidiennes : chaque défi réussi rapporte des étoiles et des badges.",
    tilt: "tilt-l",
  },
  {
    icon: <Plate className="w-14 h-14" />,
    bg: "var(--blue)",
    title: "Des repas équilibrés",
    text: "L'enfant compose ses assiettes en s'amusant et découvre, niveau après niveau, comment équilibrer ses repas en toute autonomie.",
    tilt: "tilt-r",
  },
  {
    icon: <ChatBot className="w-14 h-14" />,
    bg: "var(--pink)",
    title: "Un assistant IA copain",
    text: "« Est-ce que je peux manger des dattes ? » L'assistant répond avec des mots d'enfant, à partir d'informations fiables et validées.",
    tilt: "tilt-l",
  },
];

function Features() {
  return (
    <section id="fonctionnalites" className="max-w-6xl mx-auto px-5 py-24 scroll-mt-24">
      <Reveal className="text-center">
        <p className="font-script text-3xl" style={{ color: "var(--coral)" }}>ce qu'on y fait</p>
        <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl mt-1">Trois façons de jouer</h2>
      </Reveal>
      <div className="grid md:grid-cols-3 gap-8 mt-14">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={i * 120}>
            <article className={`sticker tilt-card ${f.tilt} p-7 h-full`}>
              <div className="w-20 h-20 rounded-3xl border-[3px] border-[var(--green)] flex items-center justify-center mb-5" style={{ background: f.bg }}>
                {f.icon}
              </div>
              <h3 className="font-display font-semibold text-2xl">{f.title}</h3>
              <p className="mt-3 font-medium">{f.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Assistant IA (chat mockup) ---------- */
type Msg = { from: "kid" | "bot"; text: string; typing?: boolean };
const CHAT_SCRIPT: Msg[] = [
  { from: "kid", text: "Est-ce que je peux manger des dattes ? 😊" },
  { from: "bot", text: "", typing: true },
  { from: "bot", text: "Bonne question ! Les dattes contiennent beaucoup de sucre. Tu peux en manger une petite, avec un repas équilibré !" },
  { from: "bot", text: "Tu veux relever le défi « Compose ton goûter équilibré » ? 🌟" },
];

function Assistant() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % (CHAT_SCRIPT.length + 2)), 2100);
    return () => clearInterval(id);
  }, []);
  const visible = CHAT_SCRIPT.slice(0, Math.min(step, CHAT_SCRIPT.length));

  return (
    <section id="assistant" className="py-24 scroll-mt-24" style={{ background: "var(--green)" }}>
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <p className="font-script text-3xl" style={{ color: "var(--yellow)" }}>il répond à tout</p>
          <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl mt-1" style={{ color: "var(--cream)" }}>
            Un copain intelligent, des réponses fiables
          </h2>
          <p className="mt-5 text-lg font-medium" style={{ color: "var(--mint)" }}>
            L'assistant de NutriQuest puise ses réponses dans une base de connaissances validée par des
            professionnels de santé, puis les reformule avec des mots simples et adaptés à l'âge de l'enfant.
          </p>
          <ul className="mt-7 space-y-3">
            {[
              "Sources nutritionnelles vérifiées (technologie RAG)",
              "Langage adapté à chaque âge, jamais angoissant",
              "Encourage l'autonomie sans remplacer le médecin",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 font-semibold" style={{ color: "var(--cream)" }}>
                <span className="mt-0.5 w-6 h-6 shrink-0 rounded-full border-[2.5px] border-[var(--green)] flex items-center justify-center text-xs font-extrabold" style={{ background: "var(--yellow)", color: "var(--green)" }}>✓</span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150}>
          <div className="sticker !bg-white p-4 sm:p-6 tilt-r">
            <div className="flex items-center gap-3 pb-4 border-b-[3px] border-[var(--green)]">
              <div className="w-11 h-11 rounded-2xl border-[2.5px] border-[var(--green)] flex items-center justify-center" style={{ background: "var(--blue)" }}>
                <ChatBot className="w-7 h-7" />
              </div>
              <div>
                <p className="font-display font-semibold leading-none">Nutri, ton copain</p>
                <p className="text-xs font-bold mt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full inline-block" style={{ background: "var(--mint)", border: "1.5px solid var(--green)" }} />
                  en ligne
                </p>
              </div>
            </div>
            <div className="pt-4 space-y-3 min-h-[280px]" aria-live="polite">
              {visible.map((m, i) =>
                m.typing ? (
                  <div key={i} className="chat-msg flex gap-1.5 items-center rounded-2xl rounded-tl-sm border-[2.5px] border-[var(--green)] px-4 py-3 w-fit" style={{ background: "var(--cream)" }}>
                    <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
                  </div>
                ) : (
                  <div
                    key={i}
                    className={`chat-msg max-w-[85%] rounded-2xl border-[2.5px] border-[var(--green)] px-4 py-2.5 font-semibold text-[15px] ${
                      m.from === "kid" ? "ml-auto rounded-br-sm text-white" : "rounded-tl-sm"
                    }`}
                    style={{ background: m.from === "kid" ? "var(--coral)" : "var(--cream)" }}
                  >
                    {m.text}
                  </div>
                )
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Steps ---------- */
const STEPS = [
  { icon: <Apple className="w-12 h-12" />, title: "Crée ton héros", text: "L'enfant choisit son avatar et les parents renseignent son profil : âge, préférences et recommandations du médecin." },
  { icon: <Trophy className="w-12 h-12" />, title: "Relève les défis", text: "Chaque jour, de nouvelles missions : deviner, classer, composer. Les étoiles s'accumulent et les niveaux se débloquent." },
  { icon: <Heart className="w-12 h-12" />, title: "Grandis en confiance", text: "Petit à petit, l'enfant comprend son alimentation et fait ses choix tout seul, fièrement, comme un grand." },
];

function Steps() {
  return (
    <section className="max-w-6xl mx-auto px-5 py-24">
      <Reveal className="text-center">
        <p className="font-script text-3xl" style={{ color: "var(--coral)" }}>c'est parti</p>
        <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl mt-1">Comment ça marche ?</h2>
      </Reveal>
      <div className="grid md:grid-cols-3 gap-8 mt-14">
        {STEPS.map((s, i) => (
          <Reveal key={s.title} delay={i * 120}>
            <article className="relative pt-10 text-center">
              <span className="font-display font-bold text-[7rem] leading-none absolute -top-8 left-1/2 -translate-x-1/2 -z-0 select-none" style={{ color: "var(--pink)" }} aria-hidden="true">
                {i + 1}
              </span>
              <div className="relative z-10">
                <div className="w-20 h-20 mx-auto rounded-full border-[3px] border-[var(--green)] flex items-center justify-center bg-white shadow-[4px_4px_0_var(--green)]">
                  {s.icon}
                </div>
                <h3 className="font-display font-semibold text-2xl mt-5">{s.title}</h3>
                <p className="mt-3 font-medium max-w-[36ch] mx-auto">{s.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Stats band ---------- */
const STATS = [
  { n: "3", label: "modes de jeu : défis, repas, questions" },
  { n: "7–12", label: "ans, l'âge de nos petits héros" },
  { n: "100%", label: "des infos validées par des pros de santé" },
];

function Stats() {
  return (
    <section className="border-y-[3px] border-[var(--green)] py-16" style={{ background: "var(--yellow)" }}>
      <div className="max-w-6xl mx-auto px-5 grid sm:grid-cols-3 gap-10 text-center">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 100}>
            <p className="font-display font-bold text-6xl sm:text-7xl tracking-tight">{s.n}</p>
            <p className="font-bold mt-2 max-w-[26ch] mx-auto">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Parents ---------- */
function Parents({ onTry }: { onTry: () => void }) {
  return (
    <section id="parents" className="max-w-6xl mx-auto px-5 py-24 scroll-mt-24">
      <Reveal>
        <div className="rounded-[3rem] sm:rounded-[6rem] border-[3px] border-[var(--green)] px-6 sm:px-16 py-16 text-center shadow-[8px_8px_0_var(--green)]" style={{ background: "var(--mint)" }}>
          <p className="font-script text-3xl" style={{ color: "var(--coral)" }}>parents, on pense à vous</p>
          <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl mt-2 leading-tight">
            Un jeu pour eux,<br />une tranquillité pour vous
          </h2>
          <p className="mt-6 text-lg font-semibold max-w-[58ch] mx-auto">
            Vous définissez le profil de votre enfant, vous suivez sa progression et chaque réponse de
            l'assistant s'appuie sur des informations fiables. NutriQuest est un compagnon éducatif :
            il accompagne, il ne remplace jamais l'avis de votre médecin.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-bold">
            {["Profil personnalisé", "Suivi de progression", "Contrôle parental", "Données protégées"].map((t) => (
              <span key={t} className="px-4 py-2 rounded-full border-[2.5px] border-[var(--green)] bg-white">{t}</span>
            ))}
          </div>
          <button type="button" onClick={onTry} className="btn btn-primary mt-10">
            Rejoindre l'aventure <span className="btn-arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Final CTA ---------- */
function FinalCta({ onTry }: { onTry: () => void }) {
  return (
    <section className="relative overflow-hidden py-24" style={{ background: "var(--pink)" }}>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="floaty absolute top-[14%] left-[8%]" style={{ "--rot": "-8deg" } as React.CSSProperties}><Apple className="w-16" /></div>
        <div className="floaty absolute bottom-[16%] right-[8%]" style={{ "--rot": "9deg", "--delay": ".7s" } as React.CSSProperties}><Carrot className="w-16" /></div>
        <div className="floaty absolute top-[20%] right-[20%] hidden sm:block" style={{ "--rot": "5deg", "--delay": "1.2s" } as React.CSSProperties}><Star className="w-12" /></div>
      </div>
      <Reveal className="relative z-10 text-center px-5">
        <h2 className="font-display font-bold uppercase text-4xl sm:text-6xl leading-tight">
          Prêt·e à jouer<br />avec ton assiette ?
        </h2>
        <p className="font-script text-3xl mt-4" style={{ color: "var(--green)" }}>l'aventure commence bientôt…</p>
        <button type="button" onClick={onTry} className="btn btn-primary mt-8 text-xl">
          Être prévenu du lancement <span className="btn-arrow" aria-hidden="true">→</span>
        </button>
      </Reveal>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  const word = "NUTRIQUEST".split("");
  return (
    <footer className="py-16 text-center" style={{ background: "var(--green)" }}>
      <p className="font-display font-bold text-[13vw] sm:text-8xl leading-none select-none" aria-label="NutriQuest">
        {word.map((l, i) => (
          <span key={i} className="bounce-letter" style={{ color: "var(--cream)" }} aria-hidden="true">{l}</span>
        ))}
      </p>
      <p className="font-script text-2xl mt-6" style={{ color: "var(--mint)" }}>
        apprendre à bien manger, en jouant
      </p>
      <nav className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-bold" aria-label="Pied de page">
        <a href="#fonctionnalites" className="hover:text-[var(--yellow)] transition-colors" style={{ color: "var(--cream)" }}>Le jeu</a>
        <a href="#assistant" className="hover:text-[var(--yellow)] transition-colors" style={{ color: "var(--cream)" }}>Assistant IA</a>
        <a href="#parents" className="hover:text-[var(--yellow)] transition-colors" style={{ color: "var(--cream)" }}>Parents</a>
        <a href="#top" className="hover:text-[var(--yellow)] transition-colors" style={{ color: "var(--cream)" }}>Haut de page</a>
      </nav>
      <p className="mt-10 text-xs font-semibold" style={{ color: "var(--mint)" }}>
        © 2026 NutriQuest — Projet pédagogique. NutriQuest ne remplace pas l'avis d'un professionnel de santé.
      </p>
    </footer>
  );
}

/* ---------- Notify modal ---------- */
function NotifyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    setState("idle");
    setEmail("");
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { clearTimeout(t); window.removeEventListener("keydown", onKey); };
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) { setState("error"); return; }
    try {
      const list = JSON.parse(localStorage.getItem("nutriquest-emails") || "[]");
      list.push({ email: email.trim(), at: new Date().toISOString() });
      localStorage.setItem("nutriquest-emails", JSON.stringify(list));
    } catch { /* storage unavailable — still confirm visually */ }
    setState("done");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notify-title"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{ background: "rgba(3, 89, 77, 0.55)" }}
    >
      <div ref={dialogRef} className="sticker !bg-white max-w-md w-full p-7 sm:p-9 chat-msg">
        <div className="flex items-start justify-between gap-4">
          <div className="w-14 h-14 rounded-2xl border-[3px] border-[var(--green)] flex items-center justify-center shrink-0" style={{ background: "var(--yellow)" }}>
            <Star className="w-8 h-8" />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="w-10 h-10 rounded-full border-[2.5px] border-[var(--green)] font-display font-bold hover:bg-[var(--pink)] transition-colors"
          >
            ✕
          </button>
        </div>

        {state === "done" ? (
          <div className="text-center py-6">
            <p className="font-display font-bold text-3xl">Youpi ! 🎉</p>
            <p className="mt-3 font-semibold">
              Merci ! On te préviendra dès que l'aventure NutriQuest commence.
            </p>
            <button type="button" onClick={onClose} className="btn btn-primary mt-6">Super !</button>
          </div>
        ) : (
          <>
            <h2 id="notify-title" className="font-display font-bold text-2xl mt-5">Sois prévenu du lancement</h2>
            <p className="mt-2 font-medium">
              NutriQuest arrive bientôt. Laisse ton e-mail pour être parmi les premiers à jouer !
            </p>
            <form onSubmit={submit} className="mt-5 space-y-3" noValidate>
              <label htmlFor="notify-email" className="font-bold text-sm">Ton adresse e-mail</label>
              <input
                id="notify-email"
                ref={inputRef}
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setState("idle"); }}
                placeholder="parent@exemple.fr"
                className="w-full rounded-2xl border-[3px] border-[var(--green)] px-4 py-3 font-semibold placeholder:opacity-50 focus:outline-none focus:ring-4 focus:ring-[var(--mint)]"
                aria-invalid={state === "error"}
                aria-describedby={state === "error" ? "notify-error" : undefined}
              />
              {state === "error" && (
                <p id="notify-error" role="alert" className="text-sm font-bold" style={{ color: "#c2400c" }}>
                  Oups ! Vérifie ton adresse e-mail, elle semble incomplète.
                </p>
              )}
              <button type="submit" className="btn btn-primary w-full justify-center">
                Je veux jouer ! <span className="btn-arrow" aria-hidden="true">→</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- App ---------- */
export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <>
      <Nav onTry={openModal} />
      <main>
        <Hero onTry={openModal} />
        <Marquee />
        <Features />
        <Assistant />
        <Steps />
        <Stats />
        <Parents onTry={openModal} />
        <FinalCta onTry={openModal} />
      </main>
      <Footer />
      <NotifyModal open={modalOpen} onClose={closeModal} />
    </>
  );
}
