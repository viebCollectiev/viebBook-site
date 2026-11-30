// viebBook landing page: dark product layout with a drawn app window and a bento grid of feature tiles.
import { Flashcard } from "@/components/Flashcard";
import { Mark } from "@/components/Mark";
import { downloads, features, flashcard, hero, learn, privacy, RELEASES, VERSION } from "@/lib/content";

const byKey = Object.fromEntries(features.map((f) => [f.key, f]));

function AppWindow() {
  return (
    <div className="relative mx-auto w-full max-w-5xl text-left">
      <div className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 rounded-[40px] bg-[radial-gradient(60%_60%_at_50%_30%,rgba(110,190,150,.25),transparent_70%)] blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl bg-[#111815] ring-1 ring-white/10 shadow-[0_40px_120px_-40px_rgba(0,0,0,.9)]">
        <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="ml-4 hidden text-xs text-white/40 sm:block">Wirtschaft und Gesellschaft · Kapitel 4</span>
        </div>
        <div className="grid grid-cols-[1fr] sm:grid-cols-[180px_1fr] lg:grid-cols-[180px_1fr_260px]">
          <aside className="hidden border-r border-white/5 p-4 text-[13px] sm:block">
            {["Übersicht", "Suche", "Lernen"].map((x) => (
              <div key={x} className="rounded-md px-2 py-1.5 text-white/50">
                {x}
              </div>
            ))}
            <div className="mt-4 px-2 text-[11px] uppercase tracking-wider text-white/30">Bücher</div>
            {["Wirtschaft", "Recht", "Sprache"].map((x, i) => (
              <div key={x} className={`mt-1 rounded-md px-2 py-1.5 ${i === 0 ? "bg-white/10 text-white" : "text-white/50"}`}>
                {x}
              </div>
            ))}
          </aside>
          <div className="p-6 sm:p-8">
            <div className="text-[11px] uppercase tracking-[.2em] text-white/35">4.1 Lohn</div>
            <div className="mt-2 text-2xl font-semibold text-white">Brutto und Netto</div>
            <p className="mt-4 text-sm leading-7 text-white/60">
              Der <mark className="rounded bg-[#f6dc6b]/30 px-1 text-white">Bruttolohn</mark> ist der vereinbarte Lohn.
              Nach den Abzügen für die Sozialversicherungen bleibt der{" "}
              <mark className="rounded bg-[#8fd3a8]/30 px-1 text-white">Nettolohn</mark>, der dir ausbezahlt wird.
            </p>
            <div className="mt-6 rounded-xl bg-white/[.04] p-4 ring-1 ring-white/10">
              <div className="text-xs text-white/40">Aufgabe 4.2</div>
              <div className="mt-2 h-2 w-3/4 rounded bg-white/10" />
              <div className="mt-2 h-2 w-1/2 rounded bg-white/10" />
              <div className="mt-4 rounded-lg bg-black/30 px-3 py-2 font-mono text-xs text-[#8fd3a8]">CHF 4&apos;492.80</div>
            </div>
          </div>
          <div className="hidden border-l border-white/5 p-4 lg:block">
            <div className="text-xs font-medium text-white/70">KI fragen</div>
            <div className="mt-3 ml-6 rounded-xl rounded-tr-sm bg-[#2e3850] p-3 text-xs text-white/85">
              Warum ist der Nettolohn tiefer?
            </div>
            <div className="mt-3 rounded-xl rounded-tl-sm bg-white/[.06] p-3 text-xs leading-5 text-white/70">
              Vom Bruttolohn werden Beiträge an AHV, IV, EO, ALV und die Pensionskasse abgezogen …
              <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-pulse bg-white/60" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Tile({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-white/[.03] p-7 ring-1 ring-white/10 ${className}`}>{children}</div>
  );
}

function TileText({ k }: { k: string }) {
  return (
    <>
      <h3 className="text-lg font-semibold text-white">{byKey[k].title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-white/55">{byKey[k].text}</p>
    </>
  );
}

export default function Home() {
  return (
    <div className="min-h-dvh overflow-x-clip bg-night text-white selection:bg-[#8fd3a8] selection:text-night">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

      <header className="sticky top-0 z-20 border-b border-white/5 bg-night/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-8">
          <a href="#" className="flex items-center gap-2 font-semibold">
            <Mark className="size-7" />
            viebBook
          </a>
          <nav className="flex items-center gap-6 text-sm text-white/60">
            <a href="#funktionen" className="hidden hover:text-white sm:inline">
              Funktionen
            </a>
            <a href="#lernen" className="hidden hover:text-white sm:inline">
              Lernen
            </a>
            <a href="#laden" className="rounded-full bg-white px-4 py-1.5 font-medium text-night hover:bg-cream">
              Laden
            </a>
          </nav>
        </div>
      </header>

      <section className="relative px-4 pb-24 pt-20 text-center sm:px-8 sm:pt-28">
        <a
          href={RELEASES}
          className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs text-white/70 ring-1 ring-white/10 hover:bg-white/10"
        >
          <span className="size-1.5 rounded-full bg-[#8fd3a8]" />
          Neu in {VERSION}: Sync auch unterwegs
        </a>
        <h1 className="mx-auto mt-8 max-w-4xl text-[clamp(44px,8vw,96px)] font-semibold leading-[.95] tracking-[-.045em]">
          Lernen, das sich{" "}
          <span className="bg-gradient-to-r from-[#efe6d8] via-[#8fd3a8] to-[#7fa2e8] bg-clip-text text-transparent">
            leicht anfühlt.
          </span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/60">{hero.lead}</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={downloads.mac.href}
            className="rounded-full bg-white px-7 py-3.5 font-medium text-night shadow-[0_0_40px_-8px_rgba(143,211,168,.7)] transition hover:bg-cream"
          >
            Für Mac laden
          </a>
          <a
            href={downloads.android.href}
            className="rounded-full bg-white/5 px-7 py-3.5 font-medium ring-1 ring-white/15 transition hover:bg-white/10"
          >
            Für Android laden
          </a>
        </div>
        <div className="mt-20">
          <AppWindow />
        </div>
      </section>

      <section id="funktionen" className="relative px-4 py-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-2xl text-[clamp(32px,4.5vw,52px)] font-semibold leading-[1.02] tracking-[-.035em]">
            Alles für den Schulalltag. <span className="text-white/40">Nichts, was ablenkt.</span>
          </h2>
          <div className="mt-14 grid gap-4 md:grid-cols-6">
            <Tile className="md:col-span-4">
              <TileText k="notes" />
              <div className="mt-8 flex flex-wrap gap-3">
                {["#f6dc6b", "#8fd3a8", "#7fa2e8", "#f2a0b6"].map((c) => (
                  <span key={c} className="h-9 w-24 rounded-lg opacity-80" style={{ background: c }} />
                ))}
                <span className="grid h-9 place-items-center rounded-lg bg-white/10 px-3 text-xs text-white/60">+ Haftnotiz</span>
              </div>
            </Tile>
            <Tile className="md:col-span-2">
              <TileText k="exam" />
              <div className="mt-6 flex items-end gap-3">
                <span className="text-6xl font-semibold tracking-tight">5.25</span>
                <span className="pb-2 text-sm text-white/40">27 / 32 Punkte</span>
              </div>
            </Tile>
            <Tile className="md:col-span-2">
              <TileText k="cards" />
              <Flashcard
                front={flashcard.front}
                back={flashcard.back}
                className="mt-6 h-40"
                frontClassName="justify-between rounded-2xl bg-cream p-4 text-sm font-medium text-night"
                backClassName="justify-between rounded-2xl bg-[#2e3850] p-4 text-sm text-white ring-1 ring-[#8fd3a8]/50 shadow-[0_0_30px_-8px_rgba(143,211,168,.6)]"
              />
              <p className="mt-2 text-xs text-white/35">Zum Umdrehen klicken</p>
            </Tile>
            <Tile className="md:col-span-2">
              <TileText k="ai" />
            </Tile>
            <Tile className="md:col-span-2">
              <TileText k="sync" />
              <div className="mt-6 grid w-24 grid-cols-7 gap-[3px]">
                {Array.from({ length: 49 }, (_, i) => (
                  <span
                    key={i}
                    className={`aspect-square rounded-[2px] ${(i * 7 + (i % 5) * 3) % 3 === 0 || [0, 1, 7, 8, 5, 6, 12, 13, 35, 36, 42, 43].includes(i) ? "bg-white/80" : "bg-white/10"}`}
                  />
                ))}
              </div>
            </Tile>
            <Tile className="md:col-span-6 md:flex md:items-center md:justify-between md:gap-10">
              <div>
                <TileText k="read" />
              </div>
              <div className="mt-6 flex gap-3 md:mt-0">
                <span className="rounded-xl bg-cream px-5 py-3 text-sm text-night">Hell</span>
                <span className="rounded-xl bg-black px-5 py-3 text-sm ring-1 ring-white/15">Dunkel</span>
                <span className="rounded-xl bg-white/5 px-5 py-3 font-mono text-sm ring-1 ring-white/10">125 %</span>
              </div>
            </Tile>
          </div>
        </div>
      </section>

      <section id="lernen" className="relative px-4 py-24 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="text-sm font-medium text-[#8fd3a8]">Lernen</p>
            <h2 className="mt-3 text-[clamp(32px,4.5vw,52px)] font-semibold leading-[1.02] tracking-[-.035em]">
              {learn.title}
            </h2>
            <p className="mt-5 text-white/55">{learn.lead}</p>
          </div>
          <ol className="relative space-y-3 before:absolute before:bottom-6 before:left-[19px] before:top-6 before:w-px before:bg-gradient-to-b before:from-[#8fd3a8] before:to-transparent">
            {learn.items.map((item, i) => (
              <li key={item.title} className="relative flex gap-5 rounded-2xl bg-white/[.03] p-5 ring-1 ring-white/10">
                <span className="z-10 grid size-10 shrink-0 place-items-center rounded-full bg-night font-mono text-sm text-[#8fd3a8] ring-1 ring-[#8fd3a8]/40">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-medium">{item.title}</span>
                  <span className="mt-1 block text-sm text-white/55">{item.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative px-4 py-24 sm:px-8">
        <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-br from-[#14211c] to-[#161a24] p-8 ring-1 ring-white/10 sm:p-12">
          <h2 className="text-3xl font-semibold tracking-tight">{privacy.title}</h2>
          <p className="mt-3 text-white/55">{privacy.lead}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {privacy.items.map((item) => (
              <div key={item} className="flex gap-3 text-sm leading-6 text-white/75">
                <span className="mt-1 text-[#8fd3a8]">✓</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="laden" className="relative px-4 pb-28 pt-12 text-center sm:px-8">
        <Mark className="mx-auto size-20" />
        <h2 className="mt-6 text-[clamp(36px,6vw,72px)] font-semibold tracking-[-.04em]">Bereit für die nächste Prüfung?</h2>
        <div className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
          {Object.values(downloads).map((d) => (
            <a
              key={d.label}
              href={d.href}
              className="rounded-2xl bg-white/[.04] p-6 text-left ring-1 ring-white/10 transition hover:bg-white/[.08]"
            >
              <span className="block text-xl font-semibold">{d.label}</span>
              <span className="mt-1 block text-sm text-white/45">{d.requirement}</span>
              <span className="mt-5 inline-block text-sm text-[#8fd3a8]">viebBook {VERSION} laden →</span>
            </a>
          ))}
        </div>
      </section>

      <footer className="relative border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-white/40 sm:flex-row sm:justify-between sm:px-8">
          <span>viebBook · ein Projekt von viebCollectiev</span>
          <a href={RELEASES} className="hover:text-white">
            Versionen und Versionshinweise
          </a>
        </div>
      </footer>
    </div>
  );
}
