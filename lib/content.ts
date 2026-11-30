// Copy shared by every page design. Keep it free of third-party product names.

export const RELEASES = "https://github.com/the-shoemaker/viebBook-updates/releases";
export const VERSION = "2.8.0";

export const downloads = {
  mac: {
    label: "Mac",
    href: `${RELEASES}/tag/v${VERSION}`,
    requirement: "macOS 14 oder neuer · Apple silicon",
  },
  android: {
    label: "Android",
    href: `${RELEASES}/tag/android-v${VERSION}`,
    requirement: "Android 10 oder neuer",
  },
} as const;

export const hero = {
  title: "Deine Lehrmittel. Offline. Ohne Ablenkung.",
  lead:
    "viebBook ist ein schneller Reader für deine Schulbücher. Lies, löse Aufgaben, markiere, mach Notizen und lerne mit Lernkarten und Probeprüfungen – alles lokal auf deinem Gerät.",
};

export type Feature = { key: string; title: string; text: string };

export const features: Feature[] = [
  {
    key: "read",
    title: "Lesen und lösen",
    text: "Ein ruhiger Reader mit hellem und dunklem Modus, Zoom und mehreren Fenstern. Antworten speicherst du direkt in der Aufgabe.",
  },
  {
    key: "notes",
    title: "Notizen, die bleiben",
    text: "Markierungen in vier Farben, Haftnotizen mit Text oder Zeichnung, Lesezeichen und eigene Seiten. Jede Änderung hat einen Verlauf.",
  },
  {
    key: "ai",
    title: "KI fragen",
    text: "Markiere eine Stelle und lass sie dir erklären. Bei Aufgaben erklärt die KI den Weg, statt die Lösung hinzuschreiben.",
  },
  {
    key: "cards",
    title: "Lernkarten",
    text: "Karten für ein Kapitel erstellen lassen und mit «Gewusst» und «Nochmal» üben. Export als TSV für Anki.",
  },
  {
    key: "exam",
    title: "Probeprüfungen",
    text: "Übungsrunden und bewertete Probeprüfungen mit Punkten und einer geschätzten Schweizer Note.",
  },
  {
    key: "sync",
    title: "Synchronisieren",
    text: "Mac und Android mit einem QR-Code verbinden. Antworten, Notizen und Lernfortschritt bleiben auf allen Geräten gleich.",
  },
];

export const learn = {
  title: "Lernen, abgestimmt auf deine Lernziele",
  lead:
    "Erstelle ein Lernset aus Lernzielen, einem PDF, einem Foto oder Buchkapiteln. viebBook bereitet daraus passende Aktivitäten vor.",
  items: [
    { title: "Lernblatt", text: "Erklärungen, Diagramme und interaktive 3D-Modelle, verlinkt mit den Stellen im Buch." },
    { title: "Interaktive Übungen", text: "Kurze, einzeln bewertete Aufgaben: zuordnen, rechnen, skizzieren." },
    { title: "Probeprüfung", text: "Wächst mit Anzahl und Breite deiner Lernziele." },
    { title: "Last Minute", text: "Ausgewähltes Material für einen schnellen Durchgang vor der Prüfung." },
  ],
};

export const privacy = {
  title: "Deine Daten bleiben bei dir",
  lead: "viebBook braucht kein Konto. Du entscheidest, was dein Gerät verlässt.",
  items: [
    "Bücher, Antworten und Notizen sind lokal gespeichert.",
    "Synchronisierung läuft direkt im lokalen Netzwerk. Ein Sync-Server für unterwegs ist optional.",
    "Die KI-Hilfe ist optional. Du wählst den Anbieter: dein Claude- oder Codex-Login, ein OpenAI-kompatibler Dienst oder ein lokales Ollama-Modell.",
    "An die KI geht nur, was du markierst oder fragst.",
  ],
};

export const flashcard = {
  front: "Was ist der Unterschied zwischen Brutto- und Nettolohn?",
  back: "Der Bruttolohn ist der vereinbarte Lohn. Nach Abzug der Sozialversicherungsbeiträge wie AHV, IV, EO, ALV und Pensionskasse bleibt der Nettolohn.",
};
