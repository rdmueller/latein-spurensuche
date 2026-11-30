---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Plan: latein-spurensuche, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-11-30. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

## Key decisions

- Archetyp `explainer`: Lernende brauchen Erklärung und Herleitung (Bild, Fundbuch) vor dem Üben; Übungen dazwischen.
  Kein Spiel, kein Timer (vom Auftrag gesetzt).
- Einheiten-App `subject: latein`, alle Seiten im Strang antike-kultur (Auftrag, Karte `explainerFocus: competency`).
- Erste Version: nur Kapitel 1, 1 Wiederholungsseite + 5 Seiten (2 für antike-im-alltag, 3 für
  kalender-und-zeitrechnung), Begründung unter Notes (guess).
- Fundbuch als Skript-erzeugte SVG-Seite je Seite, Daten in `fundbuch/funde.yaml` außerhalb von `src/` (guess).
- Fundbuch steht nach den Übungen, damit es keine Übung löst (guess).
- „ab urbe conditā“: Die Seite sagt, dass die Römer meist nach Konsuln datierten und die Zählung ab 753 v. Chr.
  (überliefertes Datum) vor allem später gebraucht wurde – laut Quellen (Abweichung vom Auftrag in der Gewichtung,
  nicht im Inhalt).
- Monatsherkunft vorsichtig: Aprīlis unsicher; Maius und Iūnius „schon die Römer waren sich nicht einig“ (Ovid).
- Marken: nur Audi, Nivea, Volvo, ASICS (Firmen- oder Wikipedia-Beleg); Lego als belegtes Gegenbeispiel; Labello
  und Duplo nicht (schwach belegt) (guess).
- Lehnwörter wie Mauer, Fenster, Wein bleiben in Kapitel 2 (`lehn-und-fremdwoerter`) (guess).
- Geschichte: zwei erfundene Kinder aus Trier, Mia (11) und Jonas (12), gezeichnet nach der Vorlage (guess).
- Nur Deutsch (guess). Kein Hören/Sprechen: keine Stimme für Latein.
- Kein `scope`: keine `open-task`, kein Material des Creators (structure.md, „scope“).
- Fundbuch zeigt nur Spur → lateinisches Wort, nicht die Herkunft, damit es keine Übung derselben Seite löst (guess).
- Creator (Freigabe): kein CC-BY-SA-Foto → Amphitheater als eigenes SVG; die zwei gemeinfreien Fotos mit Nachweis.
- Creator: Marken nur als Text, keine Logos; jede Herleitung mit Beleg im Content-Guide.
- Creator: Fundbuch nach den Übungen ok; die Erklärung jeder Seite hat ein eigenes Bild (Schatzkarte, Monatsband …).
- Creator: eine Rechenaufgabe pro Seite reicht; feste Zeitpunkte, kein Jahr 0, Beispiel vorher.

## Notes

### Fach und Kompetenzen

- Einheiten-App, `subject: latein` (Karte `explainerFocus: competency`), kein `strand`. Alle Seiten der ersten
  Version üben Kompetenzen eines Strangs: `latein/antike-kultur`.
- Karte gelesen: `map/latein.yaml` aus lernapps/apps (Klon, nur gelesen), Strang `antike-kultur`.
- Kapitel 1 „Antike um uns herum“ (5-6), erste Version:
  - `antike-im-alltag` – „Ich kann in meinem Alltag Spuren der Antike entdecken, zum Beispiel in Produktnamen,
    Werbung und Gebäuden, und ihre Herkunft erklären.“ requires: roemische-goetter, stadt-rom.
  - `kalender-und-zeitrechnung` – „Ich kann erklären, woher unser Kalender stammt, und römische Monatsnamen und
    Datumsangaben wie ‚ab urbe condita‘ verstehen.“ requires: roemische-goetter.
- Kapitel 2 „Lateinische Wörter wandern“ (7-8, später): `lehn-und-fremdwoerter`, `latein-und-moderne-sprachen`,
  `lateinische-wendungen`. Kapitel 3 „Auf Stein und in Europa“ (9-10, später): `inschriften-und-abkuerzungen`,
  `latein-in-europa`.
- Wiederholung: beide Voraussetzungen üben andere Apps des Creators: `roemische-goetter` in latein-goetter-helden
  (Seiten goetterfamilie, goetter-griechisch-roemisch: Jupiter, Juno, Mars, Merkur, Venus, Saturn, Janus kommen vor),
  `stadt-rom` in latein-familie-in-rom (Seite tag-in-rom/stadt: Forum, Kapitol, Kolosseum = Amphitheater, Circus).
  Darum eine Sammel-Wiederholung „Das brauchst du hier“ am Anfang von Kapitel 1 mit
  `recap: [latein/roemische-goetter, latein/stadt-rom]` – mit der Karte geprüft: genau die requires der beiden
  Kompetenzen.

### Seiten (Kapitel `antike-um-uns`)

| Seite | Kompetenz | Was sie zeigt | Voraussetzungen, die die App nicht übt |
|---|---|---|---|
| 0 `das-brauchst-du` | recap | Götter (Jupiter, Juno, Mars, Merkur, Venus, Saturn), Orte in Rom (Forum, Kolosseum als Amphitheater, Circus) | – (ist selbst die Wiederholung) |
| 1 `bauten-in-trier` | antike-im-alltag | Römische Bauten in Trier erkennen und auf ihr Vorbild/lat. Wort zurückführen (porta, thermae, amphitheātrum) | stadt-rom (Kolosseum = Amphitheater) |
| 2 `namen-im-alltag` | antike-im-alltag | Firmen- und Produktnamen mit echter lateinischer Herkunft (Audi, Nivea, Volvo …) und Götternamen in Namen | roemische-goetter |
| 3 `monatsnamen` | kalender-und-zeitrechnung | Monatsnamen: Götter, Herrscher, Zahlwörter; warum der September der 9. Monat ist | roemische-goetter |
| 4 `wochentage` | kalender-und-zeitrechnung | Wochentage: romanische Namen aus dem Latein, deutsche teils über germanische Götter | roemische-goetter |
| 5 `jahre-zaehlen` | kalender-und-zeitrechnung | Caesars Kalenderreform, Schaltjahr, „ab urbe conditā“ umrechnen, „n. Chr.“ ist nachantik | – |

Begründung für mehrere Seiten je Baustein: Beide Kompetenzen bündeln verschiedene Arten von Spuren, die je eine
eigene Herleitung brauchen (Gebäude ↔ Namen; Monat ↔ Woche ↔ Jahr). Eine Seite je Art hält „ein neuer Schritt je
Seite“ ein und bleibt unter 350 Wörtern.

### Wie Lernende dorthin kommen (Herleitung) und welche Fehlvorstellung das Feedback fängt

- Bauten: Sie vergleichen Grundform und Zweck mit dem Vorbild in Rom (Kolosseum → Amphitheater) und leiten aus dem
  lateinischen Wort den Zweck ab. Fehlvorstellung: „Porta Nigra“ sei ein römischer Name – der Name ist mittelalterlich;
  „alles Alte ist römisch“.
- Namen: Sie zerlegen den Namen, finden das lateinische Wort und prüfen, ob die Herkunft belegt ist. Fehlvorstellung:
  Volksetymologie („klingt lateinisch, also ist es Latein“, z. B. Lego).
- Monate: Sie lesen den Namen, finden Gott/Herrscher/Zahlwort und begründen damit. Fehlvorstellung: „September =
  7. Monat heute“ / Zahl im Namen passt nicht → Jahr begann früher im März. Aprīlis: Herkunft unsicher.
- Wochentage: Sie stellen Latein, Französisch/Italienisch und Deutsch nebeneinander. Fehlvorstellung: „Donnerstag kommt
  direkt aus dem Latein“ – er kommt von einem germanischen Gott, den man mit Jupiter gleichsetzte.
- Jahre: Sie rechnen n. Chr. ↔ a. u. c. (753 + Jahr) und begründen. Fehlvorstellungen: „Die Römer zählten nach
  Christi Geburt“; Rechenfehler mit Jahren v. Chr.

### Quellen (geöffnet, Details und alle 80 Adressen in `.vibe/recherche-kapitel-1.md`)

- Makrons: en.wiktionary (je Wort geöffnet; Liste kommt in den Content-Guide). Achtung: *conditā* (kurzes i, von
  *condere* „gründen“), nicht *condītā* („gewürzt“).
- Monate: en/de.wikipedia „Roman calendar“, „Römischer Kalender“; Ovid, Fasti V (Maius: drei Deutungen, „non satis
  est liquido cognita causa mihi“) und VI (Iunius: Juno, iuniores, iungere) bei thelatinlibrary. Aprīlis: Herkunft
  unsicher (aperīre, Aphrodite/Apru, aprīcus). Quīntīlis → Iūlius 44 v. Chr., Sextīlis → Augustus 8 v. Chr.;
  Amtsjahr ab 1. Januar seit 153 v. Chr.
- Kalender: Julianischer Kalender ab 1.1.45 v. Chr.; 46 v. Chr. mit 445 Tagen (eine Quelle: 446 → Zahl weglassen,
  nur „sehr langes Jahr“); 1582: auf Do 4.10. folgte Fr 15.10. (Gregor XIII.).
- Jahreszählung: 753 v. Chr. ist Varros überliefertes Datum (andere antike Autoren: 752, 748, 814). Die Zählung
  a. u. c. war in der Antike **nicht** üblich: Man benannte Jahre nach den Konsuln; Livius' Werk heißt „Ab urbe
  conditā“. Anno Domini: Dionysius Exiguus, 525. → Die Seite sagt das so.
- Wochentage: en.wikipedia „Names of the days of the week“, de.wikipedia „Wochentag“, „Dienstag“, „Sonntag“,
  en.wiktionary (lundi … dimanche). Dienstag: germanischer Gott (Tiu/Thingsus), Gleichsetzung unsicher → vorsichtig
  formulieren. samedi/sabato/Samstag vom Sabbat, nur Saturday von Saturn.
- Marken: audi.com (Horch → audī), beiersdorf.com (Nivea, nix/nivis, 1911), en/de.wikipedia „Volvo“ (volvō, SKF
  1915; volvocars.com 403, nicht geprüft), asics.com (Anima Sana In Corpore Sano), lego.com (Lego aus dän. „leg godt“,
  Ähnlichkeit mit Latein „purely coincidental“ → Gegenbeispiel). Labello (labium + bellus): nur Herstellerangabe
  über Wikipedia → nicht verwendet (guess). Duplo: schwach belegt → nicht verwendet.
- Trier: zentrum-der-antike.de (Amt für Kulturerbe RLP), de.wikipedia „Trier“, „Porta Nigra“, „Kaiserthermen
  (Trier)“, „Amphitheater (Trier)“. Gründung um 17 v. Chr.; Porta Nigra ab 170 n. Chr., Name mittelalterlich;
  Kaiserthermen um 300, nie als Bad fertig; Amphitheater 2. Jh., bis zu 18 000 Zuschauer; Welterbe seit 1986
  (unesco.org 503, nicht geprüft).
- Bilder (Commons): Porta Nigra `File:Trier_Porta_Nigra_BW_3.JPG` (Berthold Werner, gemeinfrei),
  Kaiserthermen `File:Trier_Kaiserthermen_BW_1.JPG` (Berthold Werner, gemeinfrei), Amphitheater
  `File:Trier_Roman_amphitheatre_in_October_2011.JPG` (Nick-D, CC BY-SA 3.0). Alles andere zeichne ich als SVG.
- Ungeprüft: Volvo-Firmenseite, UNESCO-Seite (beide nicht erreichbar).

### Prüfungen und was ich behoben habe

- Musterseite: Lernenden-Check (Kl. 6) und fachliche Prüfung → Zuordnung nach Art der Herkunft, Einstieg über Mars,
  Ausnahmen Februar/April/Mai/Juni im Merke, *februa*/*Februa*, 153 v. Chr. als Amtsantritt der Konsuln, Aussprache,
  Bildnachweis der Figurenvorlage.
- Ganze App, Lernenden-Check: Kinder mit Alter und „links/rechts“ in jeder Szene (Startseite springt an der
  Wiederholung vorbei), Übergänge Laden → Schule → Brief → Jahre, Kaiserthermen- und Lego-Aufgabe verrieten sich im
  Material (umgebaut), Merke Wochentage widersprach dem Fundbuch (Montag/Sonntag als übersetzte Funde), a. u. c.
  eingeführt, Schlussbild und Alt-Text passen.
- Ganze App, fachliche Prüfung: Amphitheater kein belegtes „Vorbild“ des Kolosseums, Livius-Titel vorsichtig,
  gregorianischer Kalender in Trier 1583 / evangelisch 1700, Schalttag-Rückmeldung, ASICS mit Makrons, Lücke
  „Volvo = [volvō]“ ersetzt (audīre), Volvo-Beleg als Lexikon, niger/nigra/nigrum, Kaiserzeit bei der Woche.
- Ansicht bei 360 px: Legende der Schatzkarte lief unter das Lizenz-Badge → Bild höher.

### Umfang

- Drin: Nachwirken der Antike in Trierer Bauten, in Namen, im Kalender (Monate, Wochentage, Jahreszählung,
  Kalenderreformen).
- Nicht drin: Wortbildung (#528 Wortbaum), Mythen in Kunst und Film (#541), Geschichte bis zur Spätantike (#542),
  Lehnwörter (`lehn-und-fremdwoerter`, Kapitel 2), Inschriften (Kapitel 3), römische Zahlen (geübt in
  latein-familie-in-rom).
- Datenumfang: alle 12 Monatsnamen, alle 7 Wochentage (Latein, Französisch, Italienisch, Deutsch), drei Trierer
  Bauten (Porta Nigra, Kaiserthermen, Amphitheater), nur Markennamen mit belegter lateinischer Herkunft.
- Sprache: Deutsch; lateinische Wörter mit Makrons; Französisch/Italienisch nur als Vergleich bei den Wochentagen.
- Übungen: nur Übungen, die die App prüft. Kein Hören und Sprechen: Für Latein gibt es keine Stimme; Aussprache steht
  als Text vor dem `vocabulary`-Block.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] (skipped: Schon bei init erledigt: Archetyp explainer gesetzt, Skills installiert, Aufgaben im Plan) Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Plan freigegeben. Korrekturen am Auftrag übernommen. 5 Seiten + Wiederholung passen. Mia und Jonas ja, als erfunden gekennzeichnet.

### Answers

Quelle aller Antworten: Bauauftrag des Creators (Orchestrator-Session) zu lernapps/apps#543, Wortlaut gekürzt.

- Goal: „Ich erkenne Spuren der Antike und der lateinischen Sprache in meinem Alltag, in Wörtern, Inschriften und in
  der Geschichte Europas.“ Didaktik: „Eine Schatzsuche durch Trier und den Alltag. Jeder Fund (Monatsnamen,
  Wochentage, Firmennamen, Lehnwörter, Redewendungen, Inschriften) kommt in ein wachsendes ‚Fundbuch‘ und wird auf
  sein lateinisches Wort zurückgeführt.“
- Learners: „Fach latein · Stufen 5-6, 7-8, 9-10. Latein ist die 2. Fremdsprache am Gymnasium; 5-6 = 1. und 2.
  Lernjahr.“ Erste Version: nur 5-6.
- Model and focus: nicht gefragt. Annahme (guess): Vorbild sind die Schwester-Apps des Creators
  (latein-wortbaum, latein-goetter-helden, latein-familie-in-rom); Fokus auf Übungen mit Herleitung und dem
  wachsenden Fundbuch als Bild.
- Hurdles: „Wochentage: Die deutschen Namen kommen teils über germanische Götter (Dienstag, Donnerstag, Freitag),
  die romanischen aus dem Latein – nicht falsch gleichsetzen.“ „Aprīlis (Herkunft unsicher – so sagen).“ „Firmen-
  und Produktnamen: nur echte, belegbare lateinische Herkunft.“ „Zählung ‚n. Chr.‘ ist nachantik.“
- Content: Creator: „Fachliche Sorgfalt“-Liste im Auftrag; den Rest schreibe ich aus geprüften Quellen.
- Amount: „Erste Version = nur Kapitel 1 (5-6): antike-im-alltag, kalender-und-zeitrechnung. Kapitel 2 (7-8) und
  3 (9-10) später als increment, erst nach Go.“ „Mehrere Seiten je Baustein sind erlaubt, wenn die Didaktik es
  braucht (begründen).“ „Kapitel 1 beginnt mit ‚Das brauchst du hier‘ mit recap: [latein/roemische-goetter,
  latein/stadt-rom].“
- Languages: nicht gefragt. Annahme (guess): nur Deutsch (Erklärungen deutsch, Beispiele lateinisch), wie die
  Schwester-Apps.
- Look and feel: fixed by the archetype.
- Terms: aus dem Auftrag: „Schatzsuche“, „Fund“, „Fundbuch“; „auf sein lateinisches Wort zurückführen“.
  Annahme (guess): „Spur“ für das, was man im Alltag sieht, „Fund“ für die Spur samt lateinischem Wort.
- Finding the app: nicht gefragt. Annahme (guess): „Latein Klasse 6 Monatsnamen Herkunft“, „Latein im Alltag“,
  „römische Spuren Trier“, „Wochentage Herkunft Latein“, „ab urbe condita“.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Plan freigegeben. Kein CC-BY-SA-Foto (Amphitheater als SVG). Marken nur als Text mit Beleg. Fundbuch nach den Übungen ok, Erklärung braucht eigenes Bild. Eine Rechenaufgabe pro Seite, kein Jahr 0, Beispiel vorher. Nächster Halt: Musterseite monatsnamen.

### Content method

**Muster (Patterns).** Alle Seiten: Einstiegsaufgabe vor der Erklärung → Erklärung mit Bild → Merke (nur wo eine
Fehlvorstellung droht) → `vocabulary` „Wörter für die Übungen“ mit Aussprache als Text davor → mind. 4 Übungen, leicht →
schwer. Abschnitt-Ids überall gleich: `einstieg`, `erklaerung`, `woerter`, `uebung`, `fundbuch`.

- *Spur zurückführen* (zuordnen): `matching` heutige Spur → lateinisches Wort (rechts ≤ 35 Zeichen).
- *Echt oder nicht?* (beurteilen): `true-false` mit `hint`, Begründung im Feedback mit fremdem Beispiel.
- *Wort finden* (benennen): `language-task` `write`/`gap`, `accents: ok`, Aufgabentext sagt „Längenstriche musst du
  nicht schreiben“; `mistakes` für typische Verwechslungen.
- *Ordnen*: `ordering` (Monate nach altem Kalender; Bauten nach Zeit).
- *Erklärung wählen* (erklären): `single-choice` mit plausiblen falschen Erklärungen (Volksetymologie, Verwechslung
  Latein/Germanisch), jede mit Grund.
- *Umrechnen* (Jahre): `generated`, Jahr n. Chr. → a. u. c. (753 + n) und zurück, Fehler „+ 754“, „− 753“ diagnostiziert.

**Bilder.**
- *Fundbuch* (das wachsende Bild): eine aufgeschlagene Notizbuchseite als SVG je Seite, links die Spur von heute,
  rechts das lateinische Wort mit Makrons; die Funde früherer Seiten als Zahl „Funde bisher: n“. Erzeugt von
  `scripts/fundbuch.ts` aus `fundbuch/funde.yaml` (außerhalb von `src/`, nur das Skript liest es) nach
  `src/images/fundbuch-<seite>.svg`. Ein Fund = `{ id, seite, kapitel, spur, latein, bedeutung }`. Kapitel 2/3 hängen
  Funde an und bekommen ihre Seiten von selbst. Das Fundbuch steht **am Ende** der Seite (Abschnitt `fundbuch`, nach
  den Übungen), damit es keine Übung löst. Lernhandlung: Lernende sehen, was sie selbst herausgefunden haben, und
  lesen ab, wie viele Funde zusammenkommen.
- *Schatzkarte Trier* (Seite 1): schematisches SVG der Römerstadt (Mosel, Brücke, Porta Nigra im Norden,
  Kaiserthermen, Amphitheater im Osten), nummerierte Marker mit Legende; zeigt Lage, nicht Namen der Funde vor der Übung.
- *Fotos*: Porta Nigra, Kaiserthermen (gemeinfrei) mit Nachweis; Amphitheater als eigenes SVG (Creator: kein CC BY-SA).
- *Szene*: je Seite eine kleine Szene mit den zwei erfundenen Kindern (Vorlage story-characters.svg), als erfunden
  gekennzeichnet.
- *Monatsband* (Seite 3): zwei Reihen: altes Jahr ab Mārtius (1–10) und heutiges Jahr ab Januar; zeigt die
  Verschiebung um zwei. *Wochentags-Tabelle* (Seite 4): höchstens 2 Spalten bei 360 px → je Tag eine Zeile
  „Latein → Französisch“, Deutsch in einer eigenen Tabelle. *Zeitleiste* (Seite 5): `timeline` aus
  `src/data/ereignisse.yaml` (753 v. Chr. überliefert, 46/45 v. Chr., 525, 1582).

**Daten.** `src/data/ereignisse.yaml` (Zeitleiste); `src/data/jahre.yaml` falls die Umrechnung Schritte mit allen
Zahlen braucht. Felder für die Bedeutung heißen `bedeutung`, nie `de`.

**Komponenten.** Keine: Zuordnen, Ordnen, Schreiben und Rechnen können die eingebauten Übungen.

**Geschichte (guess).** Zwei erfundene Kinder aus Trier, Mia (11) und Jonas (12), gehen auf Schatzsuche und führen
das Fundbuch. Jede Seite: wo sie stehen (Szene), was sie finden, was als Nächstes kommt.

**Seiten (Einstieg · Wechsel · Belohnung · Geschichte).**
- 0 `das-brauchst-du`: kurzer Selbstcheck im Kopf, eine Zuordnung Gott → Aufgabe, eine Frage Kolosseum → Amphitheater
  (≤ 2 Übungen) · Lesen, Tun · „Du bist bereit für die Schatzsuche“ · Mia und Jonas bekommen das leere Fundbuch.
- 1 `bauten-in-trier`: Einstieg: Foto der Porta Nigra – „Wozu diente dieser Bau?“ · Karte ansehen, Fotos vergleichen,
  zuordnen, schreiben · erste drei Funde im Fundbuch · Start am Tor, Ziel: noch mehr Spuren in der Stadt.
- 2 `namen-im-alltag`: Einstieg: Einkaufszettel mit Namen – „Welcher klingt nach Latein?“ · Namen zerlegen, echt oder
  nicht beurteilen (Lego als Gegenbeispiel) · Funde Audi, Nivea, Volvo, ASICS · im Laden; Mias Frage zum Datum führt
  zum Kalender.
- 3 `monatsnamen` (Musterseite): Einstieg: „Septem heißt sieben. Warum ist der September dann der 9. Monat?“ (Vermutung
  wählen, aufgelöst in der Erklärung) · Monatsband lesen, ordnen, schreiben · 12 Monatsnamen im Fundbuch ·
  Kalender im Klassenzimmer; nächster Schritt: die Wochentage.
- 4 `wochentage`: Einstieg: lundi – „An welchen Himmelskörper erinnert dich das?“ · Tabellen vergleichen, zuordnen,
  falsche Gleichsetzung erkennen · Wochentage im Fundbuch · Brief an eine Austauschschülerin; nächster Schritt: Jahre.
- 5 `jahre-zaehlen`: Einstieg: Grabstein/Schild „Trier, 2000 Jahre“ – „Seit wann zählt man so?“ · Zeitleiste lesen,
  umrechnen (generated), Erklärung wählen · Fundbuch-Bilanz und Rückblick aufs Kapitel · Ende der Schatzsuche
  Kapitel 1; Ausblick auf Kapitel 2.

**Was die App nicht kann.** Kein Hören/Sprechen (keine Stimme für Latein); nur aufgeschriebene Antworten werden
geprüft; eine richtige, nicht gelistete Schreibweise zählt als falsch (die Seite sagt, dass man nachfragen darf).

**Wie ein späterer Agent anbaut.** Neues Kapitel als Ordner unter `src/`, Funde an `fundbuch/funde.yaml` anhängen,
`npm run fundbuch` (Skript) erzeugt die SVGs; Muster und Makron-Liste im Content-Guide.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite monatsnamen bauen: Fundbuch-Skript (fundbuch/funde.yaml → src/images/fundbuch-*.svg), Monatsband-SVG, Szene, 4+ Übungen; zeigt die Herkunft aller 12 Monatsnamen
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Musterseite Monatsnamen: Ja, freigegeben – die übrigen Seiten nach diesem Muster. Wochentage mit Beleg und ehrlich bei Dienstag; Firmennamen nur Text; Jahre umrechnen mit einer Rechenaufgabe, festen Zeitpunkten, kein Jahr 0.
- [x] Wiederholungsseite das-brauchst-du (recap: latein/roemische-goetter, latein/stadt-rom) mit Szene und höchstens 2 Übungen
- [x] Seite bauten-in-trier: Schatzkarte-SVG, drei Commons-Fotos mit Nachweis, Fundbuch-Seite, 4+ Übungen; zeigt Porta Nigra, Kaiserthermen, Amphitheater und ihr lateinisches Wort
- [x] Seite namen-im-alltag: Szene im Laden, Fundbuch-Seite, 4+ Übungen; zeigt belegte lateinische Markennamen und Lego als Gegenbeispiel
- [x] Seite wochentage: Tabellen Latein→Französisch und Deutsch, Fundbuch-Seite, 4+ Übungen; zeigt romanische vs. germanische Herkunft
- [x] Seite jahre-zaehlen: Zeitleiste aus src/data/ereignisse.yaml, generated-Umrechnung a. u. c., Fundbuch-Bilanz, 4+ Übungen; zeigt Caesars Reform, 1582 und die nachantike Zählung n. Chr.
<!-- tasks: pages (5 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Entry, Rules learned und Tooling-Funde übernehme ich. Der Merge liegt jetzt beim Menschen. (Danach: PR #1 gemerged, main = 9e3b837, Deploy grün.)
- [x] (skipped: Der Mensch hat PR #1 als Squash-Commit 9e3b837 auf main gemergt; Pages-Deploy laut Creator grün) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] Commit this plan on `main` and push it: the listing check and the review read it there.
- [x] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
      Creator: Den Katalogeintrag stelle ich.
- [x] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Spurensuche: Latein lebt"
subject: latein
grades: [6, 7, 8]
summary: "Du gehst mit Mia und Jonas auf Schatzsuche durch Trier und deinen Alltag: römische Bauten, lateinische Firmennamen, Monatsnamen, Wochentage und die Jahreszählung. Jeden Fund führst du auf sein lateinisches Wort zurück und trägst ihn ins Fundbuch ein."
url: https://rdmueller.github.io/latein-spurensuche/
keywords:
  - Latein im Alltag
  - Monatsnamen Herkunft
  - Wochentage Herkunft
  - ab urbe condita
  - römische Spuren Trier
  - Porta Nigra
  - Kalender Caesar
creator: { name: "Ralf D. Müller", url: "https://github.com/rdmueller" }
source: https://github.com/rdmueller/latein-spurensuche
fitness: { account: false, install: false, storage: device, thirdParty: none, checked: false }
commit: 9e3b837f73bbad0620783be14650f2c2b5ae9a43
```

## Retrospective

### Phases reached

Commit; Checkpoints Recherche + Plan (zusammen, freigegeben), Musterseite (freigegeben), Veröffentlichen (freigegeben).
Pull Request #1 als Squash-Commit 9e3b837 auf main gemergt (durch den Menschen), Pages-Deploy grün, App unter
https://rdmueller.github.io/latein-spurensuche/ geprüft: 9 Seiten mit 200, 360 px ohne Überbreite, keine fehlenden
Bilder, Selbsteinschätzung wertet aus. Katalogeintrag stellt der Creator.

### Creator turns after the plan

2 Nachrichten nach der Freigabe des Plans:
1. Freigabe der Musterseite mit Hinweisen für die nächsten Seiten (Wochentage belegen, Marken nur als Text, eine
   Rechenaufgabe ohne Jahr 0).
2. Freigabe zum Veröffentlichen mit Übernahme von Eintrag, Rules learned und Tooling-Funden.
(Danach die Nachricht zum Merge mit dem Auftrag für diese Retrospektive.)

### Where I had to guess

- Antworten zu Vorbild, Sprache, Begriffen und Suchwörtern standen nicht im Auftrag: Schwester-Apps als Vorbild, nur
  Deutsch, „Spur/Fund/Fundbuch“, Suchwörter selbst gewählt; alle als „(guess)“ im Checkpoint gezeigt und bestätigt.
- Geschichte: Namen und Aussehen von Mia (11), Jonas (12) und Camille (12) selbst festgelegt (bestätigt).
- Fünf Seiten statt zwei für die zwei Kompetenzen (bestätigt); Lehnwörter auf Kapitel 2 verschoben.
- Marken: Labello und Duplo wegen schwacher Belege weggelassen; Lego als Gegenbeispiel.
- Fundbuch nur Spur → Wort, ohne Herkunft, und nach den Übungen, damit es keine Übung löst.
- Wo die Quellen vom Auftrag abwichen (a. u. c. im Alltag unüblich, Trier „um 17 v. Chr.“, Amphitheater 2. Jh.),
  bin ich den Quellen gefolgt und habe es im Checkpoint gesagt.
- Pages-Einstellung ließ sich über den Proxy nicht lesen (403); bestätigt über die erreichbare Vorschau und die
  Ausgabe des Jobs `deploy`.
- Skill-Lücke: Ein Skript in `scripts/` braucht `@types/node` und eine Referenz-Zeile, weil `vp check` es
  typprüft; das sagt kein Skill.
- Plan-Aufgaben „Push/Publish“ hat der Mensch per Merge erledigt; die Aufgabe „publish“ darum mit Grund übersprungen.
