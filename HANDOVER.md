# Managing the TKD Junglinster website

This guide explains how the website works and how to look after it — written for
club members, **no programming knowledge required**. Keep it up to date as the
site grows.

---

## 1. The big picture

- The website is built with a tool called **Astro** and lives on **GitHub**
  (owned by the `tkd-junglinster` organisation).
- Hosting is handled by **Netlify**. Every time a change is saved to GitHub,
  Netlify automatically rebuilds and publishes the site within a minute or two.
- There is **no separate admin login** like the old WordPress site. Content is
  edited in text files in GitHub, then published automatically.
- The site is available in **three languages**: French (default), English and
  German, at `tkd-junglinster.lu/fr/`, `/en/` and `/de/`.

You never have to touch a server. The flow is always:

> **Edit a file on GitHub → save → wait ~2 minutes → it's live.**

---

## 2. Who owns what (accounts)

Everything is owned by the **club organisation**, not any individual:

| Service | Account / location | What it's for |
| --- | --- | --- |
| GitHub | [github.com/tkd-junglinster/website](https://github.com/tkd-junglinster/website) | Stores all the website files |
| Netlify | `richard@tkd-junglinster.lu` | Publishes the site, manages the domain |
| Domain | `tkd-junglinster.lu` registrar | The web address |

**Current live preview:** the site is published at
**https://tkd-junglinster.netlify.app** while it is being built. The real domain
`tkd-junglinster.lu` still points at the old WordPress site and will only be
switched over once the new site is finished and approved.

**Important:** keep the logins for these in the club's shared password manager so
they survive committee changes. Never store passwords or keys inside the website
files themselves.

---

## 3. Editing text on the site

All the wording lives in **one file**:

```
src/i18n/ui.ts
```

Inside it you'll find the same list of phrases three times — once for French
(`fr`), once for English (`en`), once for German (`de`). For example:

```
'home.hero.title': 'Bienvenue au TKD Junglinster',
```

To change wording: find the line, edit the text **between the quotes**, and leave
the part before the colon (the "key") unchanged. Do this for all three languages
so the site stays consistent. Save, and it publishes automatically.

> Tip: GitHub lets you edit files directly in the browser — open the file, click
> the pencil icon, make your change, and click **Commit changes**.

---

## 4. Editing a page's layout

Pages live in `src/pages/`, with one folder per language (`fr`, `en`, `de`).
Most page content is shared and pulled from the translations file above, so for
day-to-day text changes you only need section 3.

---

## 5. Images

Images live in the `public/` folder (for example `public/images/`). To replace
the homepage banner, upload a new image with the **same name** (`hero.png`),
or add a new one and update where it's used.

---

## 6. Languages

The three languages are French, English and German. French is the default, so
the bare address `tkd-junglinster.lu` sends visitors to the French site. The
language switcher in the top navigation lets visitors change language on any
page.

---

## 7. Sections still to be built

The following parts of the site are planned and will be documented here as they
are added:

- **Home** ✅ (built)
- **Join us** ✅ (built) — fees, free trials, Spond sign-up, medical info, min age
- **Training** ✅ (built) — groups, weekly timetable, venues with maps
- **Calendar** ✅ (built) — the club's own annual calendar (camps, gradings,
  local festivals); renamed from "Events", lives at `/calendar/`
- **Competitions** ✅ (built) — automatically updated calendar (see below)
- **About** ✅ (built) — what taekwondo is, the five virtues, dojang etiquette,
  photo use (still to add: coach names/grades)
- **Belt quiz** ✅ (built) — practice for the belt-exam quiz, English and German
  only (see below)
- **News & gallery** — simple posts with a photo and text (hidden from the nav
  for now; the `/news` pages exist but aren't linked)

### Club rules and photo consent

New members are pointed at two things before they sign up on SPOND. Both are
sections of the **About** page, and the **Join us** page links straight to them:

- **Club rules** — the dojang etiquette list, at `/about#rules`
- **Photos and video** — what members are consenting to when they tick the photo
  consent box on the SPOND form, at `/about#photos`

The wording for both lives in `src/i18n/content.ts` under `about.rules`,
`about.photos` and `join.rulesBody`, in all three languages.

**Keep the photo section truthful.** It currently says photos are published on
this website and the club's Facebook and Instagram pages, that the commune may
occasionally reuse a club photo, that a parent or guardian consents for members
under 18, and that anyone can ask for a published photo to be removed by
emailing the club. If the club starts using a new channel (for example TikTok,
or sending photos to the press), add it to that list first — members consented
to what is written there, nothing wider.

### Competitions calendar (display built; automation planned)

The **Competitions** page already shows upcoming competitions, each linking to
its registration page on martial.events. For now the list is kept in the file
`src/data/competitions.json`. The planned automation will run a job once a week
to look up new competitions in Luxembourg, Belgium, France and Germany, put them
in a Google Sheet for a manager to approve, and refresh that file automatically.
Full instructions will be added here once that automation is built.

### Calendar — how to add or edit an event

The **Calendar** page (at `/calendar/`) is the club's own promotional calendar.
Each event is a folder under `src/content/events/`. To add an event, copy an
existing folder (for example `summer-camp-denmark-2026`) and edit the files
inside:

- **`meta.json`** — the facts (edited once, shared by all languages):
  - `type`: `camp`, `competition`, `grading`, `social` or `other`
    (shown as a small grey label on the card)
  - `sortDate`: a date `YYYY-MM-DD` used only to put events in order; use an
    approximate date if the real one isn't known yet
  - `tentative`: `true` if the date isn't fixed yet (shows an amber
    "Tentative date" badge); `false` or omit once the date is confirmed
  - `location`: where it happens, e.g. `"Op Fréinen"` (optional)
  - `heroImage`: a photo placed in `public/images/events/` (optional)
  - `featured`: `true` to highlight it with a "Don't miss" flag
  - `links`: buttons shown on the event page, e.g.
    `[{ "label": "Application form", "url": "https://..." }]`
- **`en.md`, `fr.md`, `de.md`** — the words, one file per language. The part at
  the top (`title`, `summary`, `dateDisplay`) shows on the card; the text below
  it is the full description shown on the event's own page. `dateDisplay` is
  free text, so "Early July 2027 (dates to be confirmed)" is fine.

To remove an event, delete its folder. There is a worked example you can safely
delete: `src/content/events/club-belt-grading-2026/`.

### Belt exam practice (the "Belt quiz" menu item)

A practice page for the children's belt-exam quiz, at **`/practice/en`** and
**`/practice/de`**. Unlike the rest of the site, the language comes at the end of the
address. There is no French version, because the real exam quiz (Google Forms) is
only in English and German. In French, the menu goes to `/practice/`, where you
choose English or Deutsch.

- Children pick the belt they are **testing for**, answer 10, 20 or all questions,
  and see the right answer straight away. At the end they can practise just
  their mistakes. There is no list of all questions and answers on purpose: it
  could be printed and used in the real quiz.
- The page remembers which questions a child already knows **on that device
  only** (the browser's local storage). There is no login, and nothing is sent anywhere.
- A link like `/practice/en#kup5` opens a belt directly, which is handy to send to parents.

**The questions are not edited here.** They come from the quiz project
(`C:\code\tkd-kup-quiz`): after changing its master spreadsheets, run
`uv run tools/export_practice_questions.py` there. It rewrites
`src/data/practice/en.json` and `de.json` in this project; then publish as usual.
The page's own wording (buttons, belt names, topic names) is in
`src/i18n/practice.ts`; the page itself is `src/components/PracticeQuiz.astro`.

---

## 8. If something looks broken

1. Check the **Netlify dashboard** — the latest deploy will show "Published"
   (good) or "Failed" (a recent edit has a mistake).
2. If a deploy failed, the most common cause is a typo in `src/i18n/ui.ts`
   (e.g. a missing quote or comma). Undo the last change on GitHub and it will
   republish.
3. For anything you're unsure about, ask whoever set the site up before making
   changes to the configuration files (`astro.config.mjs`, `netlify.toml`,
   `package.json`).

---

## 9. Security

- No passwords, API keys or personal logins are stored in the website files.
- Anything secret (such as keys for the competitions automation) is stored as
  encrypted **secrets** in GitHub / Netlify settings, never in the code.
