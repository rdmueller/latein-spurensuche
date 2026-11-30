/// <reference types="node" />
// Draws one page of the Fundbuch per app page: src/images/fundbuch-<seite>.svg from fundbuch/funde.yaml.
// Run: npm run fundbuch. The pages come in the order of src/app.yaml and the chapter files; a page without finds
// (the recap page) gets no Fundbuch page.
import { readFileSync, writeFileSync } from "node:fs";
import { parse } from "yaml";

interface Fund {
  id: string;
  seite: string;
  spur: string;
  latein: string;
}

function isFund(value: unknown): value is Fund {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return ["id", "seite", "spur", "latein"].every((key) => typeof record[key] === "string");
}

function readFunde(path: string): Fund[] {
  const data: unknown = parse(readFileSync(path, "utf8"));
  if (!Array.isArray(data)) throw new Error(`${path}: expected a list of finds`);
  return data.map((entry: unknown, index) => {
    if (!isFund(entry)) throw new Error(`${path}: entry ${index + 1} needs id, seite, spur and latein as text`);
    return entry;
  });
}

function escape(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

const WIDTH = 640;
const ROW = 44;
const TOP = 132;

function drawPage(pageNumber: number, neu: Fund[], bisher: number): string {
  const height = TOP + neu.length * ROW + 130;
  const rows = neu
    .map((fund, index) => {
      const y = TOP + 34 + index * ROW;
      return [
        `  <text x="40" y="${y}" font-size="24">${escape(fund.spur)}</text>`,
        `  <text x="300" y="${y}" font-size="24" font-style="italic">${escape(fund.latein)}</text>`,
        `  <line x1="40" y1="${y + 12}" x2="600" y2="${y + 12}" stroke="#d8c9a8" stroke-width="1"/>`,
      ].join("\n");
    })
    .join("\n");
  const footY = TOP + neu.length * ROW + 50;
  const total = bisher + neu.length;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${height}" font-family="sans-serif" fill="#2b2118" role="img">
  <title>Fundbuch, Seite ${pageNumber}: ${neu.length} neue Funde, ${total} Funde insgesamt</title>
  <rect x="8" y="8" width="${WIDTH - 16}" height="${height - 66}" rx="16" fill="#fbf6e9" stroke="#7a5a35" stroke-width="4"/>
  <text x="40" y="58" font-size="30" font-weight="bold">Fundbuch · Seite ${pageNumber}</text>
  <text x="40" y="108" font-size="24" font-weight="bold">Spur heute</text>
  <text x="300" y="108" font-size="24" font-weight="bold">lateinisches Wort</text>
  <line x1="40" y1="${TOP - 10}" x2="600" y2="${TOP - 10}" stroke="#7a5a35" stroke-width="2"/>
${rows}
  <text x="40" y="${footY}" font-size="24">Neu: ${neu.length} · Funde insgesamt: ${total}</text>
</svg>
`;
}

function readList(path: string, key: string): string[] {
  const data: unknown = parse(readFileSync(path, "utf8"));
  const list: unknown = typeof data === "object" && data !== null ? (data as Record<string, unknown>)[key] : undefined;
  if (!Array.isArray(list) || !list.every((item): item is string => typeof item === "string")) {
    throw new Error(`${path}: expected a list ${key}`);
  }
  return list;
}

const funde = readFunde("fundbuch/funde.yaml");
const appSeiten = readList("src/app.yaml", "chapters").flatMap((kapitel) =>
  readList(`src/${kapitel}/chapter.yaml`, "pages"),
);
const unbekannt = funde.filter((fund) => !appSeiten.includes(fund.seite));
if (unbekannt.length > 0) throw new Error(`fundbuch: unknown page ${unbekannt[0]?.seite ?? ""}`);
const seiten = appSeiten.filter((seite) => funde.some((fund) => fund.seite === seite));

let bisher = 0;
seiten.forEach((seite, index) => {
  const neu = funde.filter((fund) => fund.seite === seite);
  writeFileSync(`src/images/fundbuch-${seite}.svg`, drawPage(index + 1, neu, bisher));
  bisher += neu.length;
});
console.log(`fundbuch: ${seiten.length} Seiten, ${funde.length} Funde`);
