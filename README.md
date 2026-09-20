# بأسمائه | Bi Asma'ihi 🌿

An Arabic-first interactive web experience for discovering and reflecting on the
Names of Allah, one at a time, with their meanings drawn from referenced sources.

Instead of a dictionary-style list of all 99 Names, the site asks a simple question —
**"ما الاسم الذي ستتعرّف عليه اليوم؟"** — and reveals one Name, its concise meaning,
and (where available) its evidence from the Qur'an or Sunnah, with a link back to the
source.

## Features (v1)

- **اكتشف** — reveal a random Name with its meaning, evidence, and source.
- **استكشف** — browse or search all Names by name or meaning.
- **المحفوظة** — save Names to revisit later (stored locally in the browser via
  `localStorage`; no account or backend needed).
- **نسخ** — copy a formatted Name + meaning + source to the clipboard for sharing.

## Stack

Plain `index.html` + `style.css` + `script.js` + `names.js`. No build step, no
framework, no API, no database — just static files, which is exactly what GitHub
Pages wants.

## Running locally

Open `index.html` directly in a browser, or serve the folder locally, e.g.:

```bash
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to "Deploy from a branch", pick
   your default branch and the `/ (root)` folder.
4. Save — GitHub will publish the site at
   `https://<your-username>.github.io/<repo-name>/`.

## About the data — accuracy and sourcing

This project deliberately does **not** use AI-generated Names or meanings. Every
entry in `names.js` is built from two referenced sources, cited per Name and again
in `SOURCES` at the top of the file:

- **تقويم أم القرى** — the 99-Name list and concise meanings (the well-known
  enumeration narrated by al-Tirmidhi).
- **إسلام ويب — معجم أسماء الله الحسنى** — Qur'anic ayahs / hadith evidence for a
  subset of the Names.

Two things worth knowing if you extend this dataset:

1. The hadith establishing that Allah has 99 Names (whoever preserves/enumerates
   them enters Paradise) is agreed upon (*muttafaqun ʿalayh*). The specific
   **wording and ordering** of the 99-Name list itself — the one commonly
   circulated, including here — comes from a narration by al-Tirmidhi, and some
   scholars have discussed the authenticity of that particular enumeration. The
   in-app note under each revealed Name links back to this.
2. Scholars differ on some individual Names and their precise classification, so
   treat this list as the commonly cited one, not a closed, uncontested canon.

If you add or edit entries, keep the `{ name, meaning, evidence, sources }`
structure and always attribute a real, checkable source rather than generating a
meaning from scratch.

## Roadmap ideas (not in v1)

- A native/mobile app version once the concept is validated.
- A daily-notification "Name of the day".
- Optional accounts to sync saved Names across devices.
