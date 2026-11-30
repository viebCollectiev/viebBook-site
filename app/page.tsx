// viebBook landing page: dark navy, spotlights, bento grid, feature cards, marquee and phase cards.
import { Mark } from "@/components/Mark";
import {
  ArrowIcon,
  GridBackground,
  MagicButton,
  MovingBorderCard,
  Spotlight,
  TextGenerate,
} from "@/components/ui/effects";
import { downloads, RELEASES, VERSION } from "@/lib/content";

const nav = [
  { label: "Funktionen", href: "#funktionen" },
  { label: "Lernen", href: "#lernen" },
  { label: "Ablauf", href: "#ablauf" },
  { label: "Laden", href: "#laden" },
];

const subjects = ["Wirtschaft", "Recht", "Gesellschaft", "Sprache", "Mathematik", "Englisch", "Fachkunde", "Politik"];

/* ---------- Bento tiles ---------- */

const tile =
  "group/tile relative overflow-hidden rounded-3xl border border-white/[.1] bg-[linear-gradient(90deg,rgba(4,7,29,1)_0%,rgba(12,14,35,1)_100%)] transition duration-200 hover:shadow-xl";

function BookVisual() {
  return (
    <div className="absolute -bottom-6 -right-10 w-[85%] rotate-[-8deg] transition duration-500 group-hover/tile:rotate-[-5deg] group-hover/tile:scale-[1.03]">
      <div className="absolute -inset-8 bg-[radial-gradient(closest-side,rgba(110,80,255,.45),transparent)] blur-2xl" />
      <div className="relative grid grid-cols-2 overflow-hidden rounded-xl bg-[#f6f1e7] text-[#1b1f2a] shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)] ring-1 ring-white/10">
        <div className="border-r border-black/10 p-4 sm:p-6">
          <p className="font-mono text-[9px] uppercase tracking-[.2em] text-black/40">Kapitel 4</p>
          <p className="mt-1 text-sm font-bold sm:text-lg">Lohn und Abzüge</p>
          <p className="mt-2 text-[9px] leading-[1.7] text-black/65 sm:text-[11px]">
            Der <span className="rounded bg-[#f6dc6b] px-0.5">Bruttolohn</span> ist der vereinbarte Lohn. Nach den Abzügen
            bleibt der <span className="rounded bg-[#b5e3b0] px-0.5">Nettolohn</span>.
          </p>
        </div>
        <div className="p-4 sm:p-6">
          <p className="font-mono text-[9px] uppercase tracking-[.2em] text-black/40">Aufgabe 4.2</p>
          <div className="mt-2 space-y-2">
            <div className="h-1.5 w-full rounded bg-black/10" />
            <div className="h-1.5 w-3/4 rounded bg-black/10" />
          </div>
          <p className="mt-3 font-mono text-[10px] text-[#393BB2] sm:text-xs">CHF 4&apos;492.80</p>
        </div>
      </div>
    </div>
  );
}

function SyncOrb() {
  return (
    <div className="absolute -bottom-24 left-1/2 size-64 -translate-x-1/2 sm:size-72">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,.5),rgba(4,7,29,.2)_60%)] blur-md" />
      <div className="absolute inset-3 rounded-full bg-[radial-gradient(circle,rgba(203,172,249,.9)_1px,transparent_1.6px)] bg-[size:9px_9px] opacity-60 [mask-image:radial-gradient(circle,black_45%,transparent_70%)]" />
      <div className="absolute inset-0 rounded-full ring-1 ring-lilac/30" />
      <div className="absolute left-[22%] top-[26%] grid size-10 place-items-center rounded-xl bg-white/10 text-[10px] font-semibold backdrop-blur">
        Mac
      </div>
      <div className="absolute right-[18%] top-[18%] grid h-10 place-items-center rounded-xl bg-white/10 px-2 text-[10px] font-semibold backdrop-blur">
        Android
      </div>
      <svg aria-hidden viewBox="0 0 200 100" className="absolute inset-x-0 top-[10%] w-full">
        <path d="M60 40 Q 100 0 150 32" stroke="#cbacf9" strokeWidth="1.5" strokeDasharray="4 5" fill="none" />
      </svg>
    </div>
  );
}

function SubjectColumns() {
  const col = (items: string[], dir: "up" | "down") => (
    <div className="h-full overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]">
      <div
        className="flex flex-col gap-3 animate-scroll-up"
        style={{ animationDirection: dir === "up" ? "normal" : "reverse" }}
      >
        {[...items, ...items].map((s, i) => (
          <span key={i} className="rounded-lg bg-[#10132E] px-3 py-3 text-center text-xs opacity-60 lg:text-sm">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <div className="absolute -right-3 inset-y-0 flex w-[46%] gap-3 lg:-right-2">
      {col(subjects.slice(0, 4), "up")}
      {col(subjects.slice(4), "down")}
    </div>
  );
}

function TsvSnippet() {
  const lines = [
    ["// Lernkarten als TSV für Anki", "text-white/35"],
    ["Bruttolohn\tvereinbarter Lohn", "text-[#a5b4fc]"],
    ["Nettolohn\tnach den Abzügen", "text-[#a5b4fc]"],
    ["AHV\tAlters- und Hinterlassenen…", "text-[#a5b4fc]"],
    ["", ""],
    ["// Gewusst: 18 · Nochmal: 4", "text-white/35"],
  ];
  return (
    <div className="absolute inset-x-4 bottom-0 h-32 overflow-hidden rounded-t-2xl bg-[#0b0d1f]/90 p-4 font-mono text-[10px] leading-5 ring-1 ring-white/5 md:inset-x-auto md:right-0 md:top-0 md:h-full md:w-[55%] md:rounded-l-2xl md:rounded-tr-none md:p-5 md:text-[11px] md:leading-6">
      {lines.map(([l, c], i) => (
        <div key={i} className="flex gap-4 whitespace-pre">
          <span className="w-4 select-none text-right text-white/20">{i + 1}</span>
          <span className={c}>{l.replace("\t", "  →  ")}</span>
        </div>
      ))}
    </div>
  );
}

function Bento() {
  return (
    <section id="funktionen" className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-10">
      <div className="grid grid-cols-1 gap-4 md:auto-rows-[minmax(11rem,auto)] md:grid-cols-6 lg:grid-cols-5 lg:gap-8">
        <div className={`${tile} min-h-[22rem] md:col-span-6 md:row-span-2 lg:col-span-3 lg:min-h-[60vh]`}>
          <BookVisual />
          <div className="relative z-10 max-w-sm p-6 lg:p-10">
            <h3 className="text-lg font-bold lg:text-3xl">Deine Bücher, ruhig und offline lesbar</h3>
            <p className="mt-2 text-sm text-[#C1C2D3]">Heller und dunkler Modus, Zoom, mehrere Fenster.</p>
          </div>
        </div>

        <div className={`${tile} min-h-64 md:col-span-3 lg:col-span-2`}>
          <SyncOrb />
          <div className="relative z-10 p-6 lg:p-10">
            <h3 className="max-w-xs text-lg font-bold lg:text-2xl">Synchron auf Mac und Android</h3>
          </div>
        </div>

        <div className={`${tile} min-h-64 md:col-span-3 lg:col-span-2`}>
          <SubjectColumns />
          <div className="relative z-10 max-w-[50%] p-6 lg:p-10">
            <p className="text-sm text-[#C1C2D3]">Ein Ort für alles</p>
            <h3 className="mt-1 text-lg font-bold lg:text-2xl">Jedes Fach</h3>
          </div>
        </div>

        <div className={`${tile} min-h-44 md:col-span-3 lg:col-span-2`}>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(203,172,249,.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(203,172,249,.06)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:linear-gradient(to_left,black,transparent)]" />
          <div className="absolute bottom-4 right-4 w-44 rounded-xl bg-white/[.06] p-3 text-[11px] leading-5 text-white/70 ring-1 ring-white/10 backdrop-blur">
            <span className="text-lilac">KI:</span> Vom Bruttolohn werden AHV, IV, EO, ALV und Pensionskasse abgezogen …
          </div>
          <div className="relative z-10 max-w-[60%] p-6 lg:p-8">
            <h3 className="text-lg font-bold lg:text-xl">KI erklärt den Weg, nicht die Lösung.</h3>
          </div>
        </div>

        <div className={`${tile} min-h-64 md:min-h-44 md:col-span-3 lg:col-span-3`}>
          <TsvSnippet />
          <div className="relative z-10 p-6 md:max-w-[45%] lg:p-10">
            <p className="text-sm text-[#C1C2D3]">Neu in {VERSION}</p>
            <h3 className="mt-1 text-lg font-bold lg:text-2xl">Lernkarten, die überall mitkommen</h3>
          </div>
        </div>

        <div
          className={`${tile} flex min-h-44 flex-col items-center justify-center gap-5 p-6 text-center md:col-span-6 lg:col-span-2`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(203,172,249,.55),transparent_55%),linear-gradient(135deg,#4c1d95_0%,#1e1b4b_60%,#04071d_100%)]" />
          <h3 className="relative max-w-56 text-xl font-bold lg:text-2xl">Bereit für die nächste Prüfung?</h3>
          <a
            href="#laden"
            className="relative inline-flex items-center gap-2 rounded-lg bg-[#161A31] px-5 py-3 text-sm font-medium ring-1 ring-white/15 transition hover:bg-[#1f2447]"
          >
            viebBook laden <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Feature cards (like a project grid) ---------- */

const showcase = [
  {
    title: "Lernkarten",
    text: "Karten für ein Kapitel erstellen lassen, umdrehen, «Gewusst» oder «Nochmal».",
    tags: ["Mac", "Android", "TSV"],
    visual: (
      <div className="relative grid h-full place-items-center">
        <div className="absolute h-36 w-56 rotate-[-8deg] rounded-2xl bg-[#2e3850]" />
        <div className="relative w-60 rounded-2xl bg-white p-5 text-[#14211c] shadow-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-black/40">Frage</p>
          <p className="mt-2 text-sm font-bold leading-snug">Was ist der Unterschied zwischen Brutto- und Nettolohn?</p>
          <div className="mt-4 flex gap-2 text-[10px] font-semibold">
            <span className="rounded-full bg-[#ffe1db] px-3 py-1">Nochmal</span>
            <span className="rounded-full bg-[#d6f3d1] px-3 py-1">Gewusst</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Probeprüfungen",
    text: "Bewertete Aufgaben mit Punkten und einer geschätzten Schweizer Note.",
    tags: ["Mac", "Android"],
    visual: (
      <div className="flex h-full items-center justify-center gap-6">
        <div className="relative grid size-32 place-items-center rounded-full bg-[conic-gradient(#cbacf9_0_84%,rgba(255,255,255,.1)_84%_100%)]">
          <div className="grid size-[108px] place-items-center rounded-full bg-[#0c0e23]">
            <span className="text-3xl font-bold">5.25</span>
          </div>
        </div>
        <div className="space-y-2 text-xs text-white/60">
          <p>27 / 32 Punkte</p>
          <p className="text-[#86efac]">● 9 richtig</p>
          <p className="text-[#fca5a5]">● 2 wiederholen</p>
        </div>
      </div>
    ),
  },
  {
    title: "Lernblatt",
    text: "Erklärungen, Diagramme und 3D-Modelle, verlinkt mit den Stellen im Buch.",
    tags: ["Mac", "3D"],
    visual: (
      <div className="flex h-full items-end justify-center gap-3 px-10 pb-8">
        {[40, 62, 48, 80, 70, 92].map((h, i) => (
          <div
            key={i}
            className="w-8 rounded-t-md bg-gradient-to-t from-[#393BB2] to-[#cbacf9]"
            style={{ height: `${h}%`, opacity: 0.55 + i * 0.07 }}
          />
        ))}
      </div>
    ),
  },
  {
    title: "Notizen und Markierungen",
    text: "Vier Farben, Haftnotizen mit Text oder Zeichnung, eigene Seiten und Verlauf.",
    tags: ["Mac", "Android"],
    visual: (
      <div className="relative h-full p-8">
        <div className="space-y-3">
          <div className="h-2.5 w-[85%] rounded bg-white/15" />
          <div className="h-2.5 w-[70%] rounded bg-[#f6dc6b]/80" />
          <div className="h-2.5 w-[90%] rounded bg-white/15" />
          <div className="h-2.5 w-[55%] rounded bg-[#a9c6ee]/80" />
          <div className="h-2.5 w-[75%] rounded bg-white/15" />
        </div>
        <div className="absolute bottom-6 right-8 w-36 rotate-3 rounded bg-[#f6dc6b] p-3 text-[11px] font-medium text-black/75 shadow-xl">
          ALV nicht vergessen!
        </div>
      </div>
    ),
  },
];

function Showcase() {
  return (
    <section className="relative z-10 py-20">
      <h2 className="px-5 text-center text-[40px] font-bold leading-tight md:text-5xl">
        Eine kleine Auswahl an <span className="text-lilac">Funktionen</span>
      </h2>
      <div className="mx-auto mt-16 grid max-w-6xl gap-x-12 gap-y-16 px-5 md:grid-cols-2 sm:px-10">
        {showcase.map((item) => (
          <div key={item.title} className="group/pin [perspective:1000px]">
            <div className="rounded-2xl border border-white/[.1] bg-[#04071d] p-4 transition duration-500 group-hover/pin:[transform:rotateX(8deg)_translateY(-6px)] group-hover/pin:shadow-[0_30px_60px_-20px_rgba(57,59,178,.55)]">
              <div className="relative h-64 overflow-hidden rounded-xl bg-[#13162D] lg:h-72">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(57,59,178,.35),transparent_60%)]" />
                {item.visual}
              </div>
              <div className="px-2 pb-2">
                <h3 className="mt-5 text-xl font-bold lg:text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm text-[#BEC1DD] lg:text-base">{item.text}</p>
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex">
                    {item.tags.map((t, i) => (
                      <span
                        key={t}
                        className="grid h-9 min-w-9 place-items-center rounded-full border border-white/[.2] bg-black px-2 text-[10px] font-semibold"
                        style={{ transform: `translateX(-${6 * i}px)` }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a href="#laden" className="flex items-center gap-2 text-sm text-lilac hover:underline">
                    Ausprobieren <ArrowIcon />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Marquee of what students do with it ---------- */

const highlights = [
  { title: "Offline lesen", text: "Bücher, Aufgaben und Antworten liegen auf deinem Gerät. Kein Netz nötig." },
  { title: "Antworten direkt in der Aufgabe", text: "Schreiben, zeichnen, speichern – und später auf dem Handy weitermachen." },
  { title: "Mit einem QR-Code verbinden", text: "Mac und Android koppeln. Lokal im Netzwerk oder optional über einen Sync-Server." },
  { title: "Diktieren", text: "Sprich deine Frage an die KI. Der Text landet als Entwurf und wird nie automatisch gesendet." },
  { title: "Export", text: "Seiten als Markdown, JSON oder Text, Lernkarten als TSV für Anki." },
  { title: "Kein Konto", text: "viebBook braucht kein Login. Die KI-Hilfe ist optional und du wählst den Anbieter." },
];

function Marquee() {
  return (
    <section className="relative z-10 py-20">
      <h2 className="px-5 text-center text-[40px] font-bold leading-tight md:text-5xl">
        Gemacht für den <span className="text-lilac">Schulalltag</span>
      </h2>
      <div className="relative mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]">
        <ul className="flex w-max gap-8 py-4 animate-scroll hover:[animation-play-state:paused]">
          {[...highlights, ...highlights].map((h, i) => (
            <li
              key={i}
              aria-hidden={i >= highlights.length}
              className="w-[80vw] max-w-md shrink-0 rounded-2xl border border-white/[.1] bg-[linear-gradient(90deg,rgba(4,7,29,1)_0%,rgba(12,14,35,1)_100%)] p-8 md:w-[28rem]"
            >
              <p className="text-lg font-bold">{h.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{h.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 px-5 text-sm font-semibold text-white/50">
        <span>macOS 14+</span>
        <span>Apple silicon</span>
        <span>Android 10+</span>
        <span>Offline</span>
      </div>
    </section>
  );
}

/* ---------- Lernen: moving border cards ---------- */

const learnCards = [
  {
    title: "Lernblatt",
    text: "Aus Lernzielen, einem PDF, einem Foto oder Buchkapiteln entsteht ein Lernblatt mit Erklärungen und Visualisierungen.",
    gradient: "from-[#f0abfc] via-[#a78bfa] to-[#6366f1]",
  },
  {
    title: "Interaktive Übungen",
    text: "Kurze, einzeln bewertete Aufgaben: zuordnen, rechnen, skizzieren. Runden lassen sich nach einem Neustart fortsetzen.",
    gradient: "from-[#fda4af] via-[#f472b6] to-[#8b5cf6]",
  },
  {
    title: "Probeprüfung",
    text: "Wächst mit Anzahl und Breite deiner Lernziele und zeigt Punkte und eine geschätzte Note.",
    gradient: "from-[#fcd34d] via-[#fb7185] to-[#a855f7]",
  },
  {
    title: "Last Minute",
    text: "Ausgewähltes Material für einen schnellen Durchgang direkt vor der Prüfung.",
    gradient: "from-[#93c5fd] via-[#818cf8] to-[#c084fc]",
  },
];

function Learn() {
  return (
    <section id="lernen" className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-10">
      <h2 className="text-center text-[40px] font-bold leading-tight md:text-5xl">
        Lernen, abgestimmt auf deine <span className="text-lilac">Lernziele</span>
      </h2>
      <div className="mt-12 grid gap-10 lg:grid-cols-4">
        {learnCards.map((c) => (
          <MovingBorderCard key={c.title} className="lg:col-span-2">
            <div className="flex flex-col gap-4 p-6 md:p-8 lg:flex-row lg:items-center lg:p-10">
              <div className={`relative size-20 shrink-0 rotate-[-10deg] rounded-2xl bg-gradient-to-br ${c.gradient} shadow-[0_10px_40px_-10px_rgba(168,85,247,.8)]`}>
                <div className="absolute inset-2 rounded-xl border border-white/40" />
                <Mark className="absolute inset-3" fan="rgba(255,255,255,.9)" accent="rgba(30,27,75,.7)" />
              </div>
              <div className="lg:ms-5">
                <h3 className="text-xl font-bold md:text-2xl">{c.title}</h3>
                <p className="mt-3 font-semibold text-white/80">{c.text}</p>
              </div>
            </div>
          </MovingBorderCard>
        ))}
      </div>
    </section>
  );
}

/* ---------- Ablauf: phase cards that reveal on hover ---------- */

const phases = [
  {
    phase: "Phase 1",
    title: "Lesen und markieren",
    text: "Öffne dein Buch, markiere das Wichtige in vier Farben und schreib Notizen dazu.",
    dots: "#14b8a6",
  },
  {
    phase: "Phase 2",
    title: "Üben und fragen",
    text: "Löse Aufgaben, lass dir Stellen von der KI erklären und lerne mit Lernkarten.",
    dots: "#ec4899",
  },
  {
    phase: "Phase 3",
    title: "Prüfung simulieren",
    text: "Erstelle eine Probeprüfung aus deinen Lernzielen und sieh, wo du stehst.",
    dots: "#38bdf8",
  },
];

function Corner({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`absolute size-6 text-white/50 ${className}`} stroke="currentColor" strokeWidth="1.5">
      <path d="M12 6v12m6-6H6" />
    </svg>
  );
}

function Approach() {
  return (
    <section id="ablauf" className="relative z-10 py-20">
      <h2 className="px-5 text-center text-[40px] font-bold leading-tight md:text-5xl">
        So lernst du mit <span className="text-lilac">viebBook</span>
      </h2>
      <div className="mx-auto mt-16 flex max-w-6xl flex-col gap-4 px-5 lg:flex-row sm:px-10">
        {phases.map((p) => (
          <div
            key={p.phase}
            tabIndex={0}
            className="group/phase relative mx-auto flex h-[30rem] w-full max-w-sm items-center justify-center border border-white/[.2] p-4 outline-none lg:h-[35rem]"
          >
            <Corner className="-left-3 -top-3" />
            <Corner className="-bottom-3 -left-3" />
            <Corner className="-right-3 -top-3" />
            <Corner className="-bottom-3 -right-3" />
            <div
              aria-hidden
              className="absolute inset-0 opacity-0 transition duration-500 group-hover/phase:opacity-100 group-focus/phase:opacity-100"
            >
              <div
                className="absolute inset-0 animate-dots"
                style={{
                  backgroundImage: `radial-gradient(circle, ${p.dots} 1.2px, transparent 1.8px)`,
                  backgroundSize: "6px 6px",
                }}
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,rgba(0,3,25,.85)_75%)]" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-void to-transparent" />
            </div>
            <div className="relative z-10 text-center">
              <div className="transition duration-200 group-hover/phase:-translate-y-4 group-hover/phase:opacity-0 group-focus/phase:-translate-y-4 group-focus/phase:opacity-0">
                <span className="inline-flex rounded-full border border-lilac/40 bg-[#0c0e23] px-5 py-2 text-2xl font-bold text-lilac shadow-[0_0_20px_-4px_rgba(203,172,249,.5)]">
                  {p.phase}
                </span>
              </div>
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-0 transition duration-200 group-hover/phase:opacity-100 group-focus/phase:opacity-100">
                <h3 className="text-3xl font-bold">{p.title}</h3>
                <p className="mx-auto mt-4 max-w-xs text-sm text-[#E4ECFF]">{p.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Page ---------- */

export default function Home() {
  return (
    <main className="relative overflow-x-clip bg-void">
      <nav className="fixed inset-x-0 top-6 z-50 mx-auto flex w-max max-w-[calc(100vw-2rem)] items-center gap-5 rounded-lg border border-white/[.125] bg-[rgba(17,25,40,.75)] px-6 py-4 text-sm backdrop-blur-xl sm:gap-7 sm:px-10 sm:py-5">
        <a href="#" aria-label="viebBook" className="-ml-1 hidden sm:block">
          <Mark className="size-6" />
        </a>
        {nav.map((n) => (
          <a key={n.href} href={n.href} className="text-white/90 transition hover:text-lilac">
            {n.label}
          </a>
        ))}
      </nav>

      <header className="relative pb-20 pt-36">
        <Spotlight id="a" className="-left-10 -top-40 h-screen md:-left-32 md:-top-20" />
        <Spotlight id="b" className="left-full top-10 h-[80vh] w-[50vw]" fill="#a78bfa" />
        <Spotlight id="c" className="left-80 top-28 h-[80vh] w-[50vw]" fill="#6366f1" />
        <GridBackground />

        <div className="relative z-10 mx-auto flex max-w-[89vw] flex-col items-center justify-center pt-16 text-center md:max-w-2xl lg:max-w-[60vw]">
          <p className="text-xs uppercase tracking-[.2em] text-blue-100">viebBook {VERSION} ist da</p>
          <TextGenerate
            text="Deine Lehrmittel, offline und ohne Ablenkung"
            accentFrom={2}
            className="my-4 text-[40px] font-bold leading-[1.1] md:text-5xl lg:text-6xl"
          />
          <p className="mb-8 max-w-xl text-sm text-white/85 md:text-lg lg:text-xl">
            Lies, löse Aufgaben, markiere und lerne mit Lernkarten und Probeprüfungen. Für Mac und Android.
          </p>
          <MagicButton href="#laden">
            viebBook laden <ArrowIcon />
          </MagicButton>
        </div>
      </header>

      <Bento />
      <Showcase />
      <Marquee />
      <Learn />
      <Approach />

      <footer id="laden" className="relative z-10 overflow-hidden pb-10 pt-24">
        <div
          aria-hidden
          className="absolute inset-x-0 -bottom-40 h-[28rem] bg-[linear-gradient(to_right,rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_bottom,black,transparent_70%)]"
        />
        <div className="relative flex flex-col items-center px-5 text-center">
          <h2 className="max-w-3xl text-[40px] font-bold leading-tight md:text-5xl lg:max-w-[45vw]">
            Bereit, <span className="text-lilac">dein</span> Lernen auf das nächste Level zu bringen?
          </h2>
          <p className="my-5 max-w-xl text-white/80 md:mt-10">
            Lade viebBook kostenlos für Mac oder Android und öffne deine Bücher in wenigen Minuten.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <MagicButton href={downloads.mac.href}>
              Für Mac laden <ArrowIcon />
            </MagicButton>
            <MagicButton href={downloads.android.href}>
              Für Android laden <ArrowIcon />
            </MagicButton>
          </div>
          <p className="mt-4 text-xs text-white/45">
            {downloads.mac.requirement} · {downloads.android.requirement}
          </p>
        </div>

        <div className="relative mx-auto mt-20 flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:px-10 md:flex-row">
          <p className="text-sm font-light md:text-base md:font-normal">© 2026 viebCollectiev · viebBook</p>
          <div className="flex items-center gap-4">
            <a
              href={RELEASES}
              aria-label="Versionen auf GitHub"
              className="grid size-10 place-items-center rounded-lg bg-[rgba(17,25,40,.75)] ring-1 ring-white/[.125] backdrop-blur-lg transition hover:bg-[#1f2447]"
            >
              <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-5">
                <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
              </svg>
            </a>
            <a href={RELEASES} className="text-sm text-white/60 hover:text-white">
              Versionshinweise
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
