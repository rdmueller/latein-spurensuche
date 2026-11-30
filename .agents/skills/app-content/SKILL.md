---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

„Spurensuche: Latein lebt“ – eine Einheiten-App Latein (lernapps/apps#543). Lernende gehen mit zwei erfundenen
Kindern auf Schatzsuche durch Trier und den Alltag und tragen jeden Fund in ein wachsendes **Fundbuch** ein: die Spur
von heute und das lateinische Wort, auf das sie zurückgeht.

## Curriculum

- Fach Latein, 2. Fremdsprache am Gymnasium. Stufe 5-6 = 1. und 2. Lernjahr. Kein Land: Ordnung und Stufe kommen aus der
  Lernlandkarte `map/latein.yaml` (lernapps/apps), Strang `antike-kultur`. Kein Lehrplan nötig (Karte gibt die Ordnung).
- Einheiten-App: `subject: latein` in `src/app.yaml` (Karte `explainerFocus: competency`). Jede Seite übt Kompetenzen
  eines Strangs; in Kapitel 1 ist das `antike-kultur`.
- Kein Material des Creators; Inhalte aus geprüften Quellen (siehe „Sources“).

## Competencies

Kapitel 1 `antike-um-uns` „Antike um uns herum“ (5-6), Ordner `src/antike-um-uns/`:

- Wiederholung `das-brauchst-du.yaml`: `recap: [latein/roemische-goetter, latein/stadt-rom]` (geübt in den Apps
  latein-goetter-helden und latein-familie-in-rom).
- `antike-im-alltag` – „Ich kann in meinem Alltag Spuren der Antike entdecken, zum Beispiel in Produktnamen, Werbung
  und Gebäuden, und ihre Herkunft erklären.“ Seiten `bauten-in-trier.yaml`, `namen-im-alltag.yaml`.
- `kalender-und-zeitrechnung` – „Ich kann erklären, woher unser Kalender stammt, und römische Monatsnamen und
  Datumsangaben wie ‚ab urbe condita‘ verstehen.“ Seiten `monatsnamen.yaml`, `wochentage.yaml`, `jahre-zaehlen.yaml`.

Später (erst nach Go des Creators, als `increment/7-8` und `increment/9-10`):

- Kapitel 2 „Lateinische Wörter wandern“ (7-8): `lehn-und-fremdwoerter`, `latein-und-moderne-sprachen`,
  `lateinische-wendungen`. Hierher gehören die Lehnwörter aus der Römerzeit (Mauer, Fenster, Wein, Ziegel, Straße,
  Käse, Münze, Keller, Kiste, Pforte – alle bei DWDS geprüft; „Kalender“ und „Turm“ sind spätere Entlehnungen).
- Kapitel 3 „Auf Stein und in Europa“ (9-10): `inschriften-und-abkuerzungen`, `latein-in-europa`.

Nicht in dieser App: Wortbildung (latein-wortbaum), Mythen in Kunst und Film, Geschichte bis zur Spätantike,
römische Zahlen (latein-familie-in-rom).

Übungen wie gebaut (Id-Kürzel je Seite: `wdh-`, `bau-`, `name-`, `monat-`, `tag-`, `jahr-`):

| Seite | Einstieg | Übungen (leicht → schwer) | Funde |
|---|---|---|---|
| `das-brauchst-du` | – | `wdh-kolosseum` (single-choice) | – |
| `bauten-in-trier` | `bau-einstieg-zweck` | `bau-zweck-zuordnen` (matching), `bau-vorbild-rom` (single-choice mit Amphitheater-Zeichnung), `bau-wort-schreiben` (write), `bau-thermen-name` (single-choice mit Foto) | 4 |
| `namen-im-alltag` | `name-einstieg-audi` | `name-bedeutung-zuordnen` (matching), `name-wort-schreiben` (gap: nix, audīre), `name-asics-bedeutung` (single-choice), `name-lego-latein` (true-false mit Beleg-Text) | 4 |
| `monatsnamen` | `monat-einstieg-vermutung` | `monat-herkunft-zuordnen` (matching nach Art), `monat-wort-schreiben` (write), `monat-oktober-platz` (true-false), `monat-sextilis-heute` (single-choice) | 12 |
| `wochentage` | `tag-einstieg-lundi` | `tag-lateinisch-schreiben` (gap), `tag-franzoesisch-zuordnen` (matching), `tag-samstag-saturn` (true-false), `tag-saturday` (single-choice) | 4 |
| `jahre-zaehlen` | `jahr-einstieg-konsuln` | `jahr-begriffe-zuordnen` (matching), `jahr-alltag-auc` (true-false), `jahr-1582-warum` (single-choice), `jahr-auc-umrechnen` (generated aus `src/data/jahre.yaml`) | 3 |

Daten: `src/data/ereignisse.yaml` (Zeitleiste auf `jahre-zaehlen`), `src/data/jahre.yaml` (feste Zeitpunkte für die
Rechenaufgabe: `anlass`, `jahr`, `auc` = jahr + 753).

## Content structure

Eine Inhaltsseite hat diese Abschnitte, Ids auf allen Seiten gleich, Titel passend zur Seite:

1. `einstieg` – Szene mit Mia und Jonas (Bild; auf `bauten-in-trier` das Foto der Porta Nigra, auf `jahre-zaehlen`
   nur Text, die Szene steht dort beim Rückblick) und eine leichte Einstiegsaufgabe, bevor etwas erklärt wird. Der
   Einstieg verrät die Antwort der Einstiegsaufgabe nicht.
2. `erklaerung` – kurze Erklärung mit dem Bild der Seite (Monatsband, Schatzkarte, Tabelle, Zeitleiste); ein
   Merke-Kasten nur, wo eine Fehlvorstellung droht.
3. `woerter` – Aussprachehinweise als Text, dann ein `vocabulary`-Block „Wörter für die Übungen“.
4. `uebung` – mindestens 4 Übungen, leicht → schwer, wechselnde Typen.
5. `fundbuch` – die Fundbuch-Seite (Bild), nach den Übungen, damit sie keine Übung löst; ein Satz Rückblick und
   der nächste Schritt der Schatzsuche.

Länge: höchstens 350 Wörter Text und 350 Wörter in Aufgaben/Rückmeldungen je Seite. Die Wiederholungsseite hat nur
Text, eine Szene und höchstens 2 Übungen.

**Geschichte (erfunden, jede Seite sagt es einmal in der Bildunterschrift oder im Text):**

- Mia, 11 Jahre, kurze braune Haare, rote Jacke. Jonas, 12 Jahre, schwarze Locken, Brille, blaue Jacke mit Rucksack.
  Beide wohnen heute in Trier und lernen seit diesem Jahr Latein.
- Anliegen: Sie suchen in Trier und im Alltag Spuren der Römer und schreiben jeden Fund ins Fundbuch.
- Camille: erfundene Austauschschülerin aus Frankreich, kommt nur als Briefschreiberin vor (Wochentage, Jahre).
- Kapitel 1: 0 das leere Fundbuch (Mia und Jonas mit Alter vorgestellt) → 1 Römerbauten in Trier → 2 Namen im Laden
  → 3 Kalender im Klassenzimmer → 4 Brief von Camille (Wochentage) → 5 Jahreszahlen, Rückblick mit vollem Fundbuch
  (27 Funde). Szenen: `szene-fundbuch`, `szene-laden`, `szene-kalender`, `szene-brief`, `szene-ende`.

## Terminology

- Lernende werden geduzt. Kurze Sätze.
- „Spur“ = was man heute sieht oder hört; „Fund“ = Spur mit ihrem lateinischen Wort; „Fundbuch“; „auf ein
  lateinisches Wort zurückführen“. Nie „Etymologie“ im Lernendentext.
- Namen im deutschen Text deutsch (Jupiter, Juno, Mars, Caesar, Augustus, Janus); Latein mit Makrons nur, wo Latein
  gezeigt wird, kursiv: *Iānuārius*.
- Daten: „v. Chr.“, „n. Chr.“; „überliefert“ bei 753 v. Chr.; „um 17 v. Chr.“ für die Gründung Triers.
- Unsicheres sagen: „Woher der Name kommt, weiß man nicht sicher“ (Aprīlis); „Schon die Römer waren sich nicht
  einig“ (Maius, Iūnius).
- Aussprache (restituiert), als Text vor dem `vocabulary`-Block: c = k, ae = „ai“, v = w, qu = kw, i am Wortanfang vor
  Vokal oder zwischen Vokalen = j (*Iānus* „Jaanus“, *Maia* „Maija“); ein Strich über dem Vokal heißt Längenstrich:
  lang sprechen.
- Feld für die Bedeutung in Daten: `bedeutung`, nie `de`.

**Makrons (je Wort in en.wiktionary geprüft, Liste in `.vibe/recherche-kapitel-1.md`):**
Iānuārius, Iānus, Februārius, Februa (Fest), februa (Pl. von februum, Reinigungsmittel), Mārtius, Mārs (Mārtis), Aprīlis, aperīre, Maius, Maia,
Iūnius, Iūnō, Iūlius, Quīntīlis, Sextīlis, Augustus, September, Octōber, November, December, septem, octō, novem,
decem, mēnsis, annus, diēs, lūna, Mercurius (Mercuriī), Iuppiter (Iovis), Venus (Veneris), Sāturnus (Sāturnī), sōl
(sōlis), ab urbe conditā (*conditā* kurzes i!), urbs, kalendae, Augusta Trēverōrum, Trēverī, porta, niger/nigra,
thermae, amphitheātrum, audī/audīre, niveus/nivea, nix (nivis), volvō/volvere, Rōma, Caesar, forum, circus,
imperātor, anima, sāna, corpore, sānō.

Schreibaufgaben verlangen keine Längenstriche (`accents: ok`); der Aufgabentext sagt: „Längenstriche musst du nicht
schreiben.“

## Exercise patterns

- **Spur zurückführen** (zuordnen): `matching`, links die Spur von heute, rechts das lateinische Wort oder die
  Herkunft (≤ 35 Zeichen). Beispiel `monatsnamen.yaml`, `monat-herkunft-zuordnen`.
- **Echt oder nicht?** (beurteilen): `true-false` mit `hint`; die Rückmeldung begründet mit einem anderen Beispiel als
  die Erklärung. Gegenbeispiel Lego (dänisch „leg godt“).
- **Wort finden** (benennen): `language-task` `gap` oder `write`, `accents: ok`, `mistakes` für typische
  Verwechslungen; bei `choice` ist `mistakes.answer` das Lückenwort.
- **Ordnen**: `ordering` (Monate im alten Jahr, Ereignisse nach Zeit).
- **Erklärung wählen** (erklären): `single-choice`, falsche Optionen sind echte Fehlvorstellungen (Volksetymologie,
  Latein und Germanisch verwechselt), jede `info` nennt den Grund. Optionen werden nicht gemischt: die richtige
  Option steht auf jeder Übung an einer anderen Stelle.
- **Umrechnen** (nur `jahre-zaehlen`): ein `generated`, Jahr n. Chr. → Jahr seit Gründung Roms (753 + Jahr), feste
  Zeitpunkte aus `src/data/jahre.yaml`, kein Jahr 0, ein Beispiel vorher.
- Kein Markdown in Übungsfeldern; Übungsbeispiele ≠ Erklärbeispiele; Auswahl im Text mit „●“ markieren.

## Figures

- **Fundbuch** (wachsendes Bild): `src/images/fundbuch-<seite>.svg`, erzeugt von `npm run fundbuch`
  (`scripts/fundbuch.ts`) aus `fundbuch/funde.yaml`. Ein Fund: `{ id, seite, spur, latein }`; `seite` ist die
  Seiten-Id; die Reihenfolge der Fundbuch-Seiten folgt `src/app.yaml` und den `chapter.yaml`. Das Bild zeigt nur
  Spur → lateinisches Wort (nie die Herkunft, damit es keine Übung löst) und „Neu: n · Funde insgesamt: m“.
  Nie von Hand ändern. Im Abschnitt `fundbuch` steht ein Satz davor, was das Fundbuch ist.
- **Erklärbilder** (eigenes SVG je Seite): Monatsband (`monatsband.svg`), Schatzkarte Trier, Amphitheater-Zeichnung,
  Wochentags-Tabellen (Block `table`, höchstens 2 Spalten), Zeitleiste (`timeline`).
- **Szenen**: Mia und Jonas nach `references/story-characters.svg` der Skill `lernapps-exercise-patterns` (Kopf, runder
  Körper, Umrisse). Mia = Figur „kind-a“ (braun, rot), Jonas = „kind-b“ (Locken, Brille, blau). Was die Kinder sagen,
  steht im Seitentext, nicht im Bild (Aufschriften wie auf einem Kalender sind erlaubt). Nachweis:
  „Eigene Zeichnung, verändert nach der Figurenvorlage story-characters.svg aus dem Paket @lernapps/tooling
  (Figuren der Französisch-App von lernapps.net, CC BY 4.0)“.
- SVG: `viewBox` 640 breit, Schrift ≥ 24 (Namen 30), unten ≥ 50 px frei, jede Markierung in einer Legende.
  Farben: Papier #fbf6e9, Linien #7a5a35, Latein kursiv.
- Fotos: nur nachweislich gemeinfrei (Commons), mit `source` und `licence`. Kein CC BY-SA (Creator). Keine
  Markenlogos, keine Werbung (Markennamen nur als Text).

## Sources

Alle Quellen geöffnet am 30.11.2026, Details und Adressen in `.vibe/recherche-kapitel-1.md`.

- Makrons: en.wiktionary (je Wort).
- Monate: en/de.wikipedia „Roman calendar“/„Römischer Kalender“, Ovid Fasti V und VI (thelatinlibrary.com).
- Kalender: en.wikipedia „Julian calendar“, „Gregorian calendar“, „Ab urbe condita“, „Anno Domini“;
  de.wikipedia „Ab urbe condita (Chronologie)“.
- Wochentage: en.wikipedia „Names of the days of the week“; de.wikipedia „Montag“ … „Sonntag“, „Samstag“.
- Marken: audi.com (Audi = „Horch!“), beiersdorf.com (Nivea von nix/nivis, 1911), de/en.wikipedia „Volvo“ (volvō, 1915),
  asics.com (Anima Sana In Corpore Sano), lego.com (Lego aus „leg godt“; Latein-Ähnlichkeit Zufall). Nicht verwendet:
  Labello, Duplo (schwach belegt).
- Trier: zentrum-der-antike.de, de.wikipedia „Trier“, „Porta Nigra“, „Kaiserthermen (Trier)“, „Amphitheater (Trier)“.
- Bilder: Commons `File:Trier_Porta_Nigra_BW_3.JPG`, `File:Trier_Kaiserthermen_BW_1.JPG` (Berthold Werner, gemeinfrei).
- Ungeprüft: Firmenseite Volvo, UNESCO-Seite (nicht erreichbar).

## Adding a chapter or round

1. Kompetenzen des Kapitels aus `map/latein.yaml` (lernapps/apps) nehmen, Ids nicht umformulieren; Reihenfolge nach
   `requires`.
2. Ordner `src/<kapitel>/` mit `chapter.yaml`, in `src/app.yaml` unter `chapters` anhängen.
3. Fakten mit geöffneten Quellen belegen, neue lateinische Wörter mit Makrons in Wiktionary prüfen und oben in die
   Makron-Liste eintragen.
4. Seiten nach „Content structure“, Übungen nach „Exercise patterns“.
5. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt
   (Kapitel 1: 14 Übungen in 5 Schritten, die Rechenaufgabe zweimal).
6. Neue Funde an `fundbuch/funde.yaml` anhängen (`seite` = neue Seiten-Id), `npm run fundbuch`, Bilder in den
   Abschnitt `fundbuch` der Seite.
7. `npx --no -- lernapps check`, Screenshots bei 360 px ansehen, committen.

## Rules learned from mistakes

- Eine Zuordnung, deren rechte Seite wie die linke klingt („vom Zahlwort octō“ ↔ Oktober), verrät sich: nach der
  *Art* zuordnen lassen (Gott, Herrscher, Zahlwort, unsicher). (Lernenden-Check Musterseite)
- Eine Notiz im `vocabulary`-Block darf die Antwort einer Übung nicht wörtlich enthalten („Herkunft unsicher“ bei
  Aprīlis); ein `hint`, der auf so eine Notiz zeigt, lässt nur abschreiben. (Lernenden-Check Musterseite)
- Nie „jeder/alle“ versprechen, wo es Ausnahmen gibt: Februar (Fest *Februa*), April (unsicher), Mai/Juni (umstritten)
  passen nicht in „Gott, Herrscher, Zahl“. (fachliche Prüfung Musterseite)
- *februa* (klein) = Reinigungsmittel, *Februa* (groß) = das Fest; 153 v. Chr. = Amtsantritt der Konsuln am
  1. Januar, keine Kalenderreform. (fachliche Prüfung Musterseite)
- Erst mit bekannten Dingen einsteigen (Mars aus der Götter-Wiederholung), Neues (Janus) in den Wörtern geben.
  (Lernenden-Check Musterseite)
- Keine Frage in eine Bildunterschrift, die kein Feld prüft. (Lernenden-Check Musterseite)
- Material oder Bildunterschrift einer Übung darf die Aussage nicht wörtlich enthalten, nach der gefragt wird
  (Kaiserthermen „nie fertig“, Lego „Zufall“). (Lernenden-Check ganze App)
- Eine Lücke, deren Antwort schon in der Aufgabe steht („Volvo = [volvō]“), prüft nichts. (fachliche Prüfung)
- Kein „Vorbild“ behaupten ohne Beleg (Amphitheater Trier ↔ Kolosseum: nur „ebenfalls ein Amphitheater“).
  (fachliche Prüfung)
- Gregorianischer Kalender: in Trier ab 1583, in evangelischen Gebieten ab 1700 – nie „seit 1582 auch bei uns“.
  (fachliche Prüfung)
- Die Szene sagt in der Bildunterschrift, wer links und wer rechts steht; jede Seite muss ohne die Wiederholungsseite
  verständlich sein, denn „Loslegen“ auf der Startseite springt zur ersten Inhaltsseite. (Lernenden-Check ganze App)
- Jede Seite endet am Ort, an dem die nächste beginnt (Laden → Schule → Brief). (Lernenden-Check ganze App)
