---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: explore
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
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

<!-- One line each: decision and reason. Archetype first. Your own choice without the creator: mark "(guess)". -->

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
- [ ] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [ ] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [ ] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [ ] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [ ] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.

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

- [ ] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [ ] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [ ] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [ ] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [ ] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [ ] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [ ] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [ ] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [ ] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [ ] Load skill `lernapps-explainer`.
- [ ] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [ ] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
<!-- tasks: pattern: the one page or screen that is the pattern for the others -->
- [ ] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
<!-- tasks: pages: the other pages or screens, after the pattern -->
- [ ] Update the content guide so that it describes the app as built (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [ ] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
