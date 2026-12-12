# sivmaster.com

The website for **SIV Master** — paragliding SIV, Acro, Cross-Country and
Beginner courses in Ölüdeniz, Turkey, with APPI master instructor Artoosh
(Artun Bayrak).

## No build step

Hand-written HTML, CSS and vanilla JavaScript. There is no Node, no npm, no
bundler and no transpiler anywhere in this project, by design — the browser is
the only runtime. See `CLAUDE.md` for the full rule and the reasoning.

## Layout

```
sivmaster-site/     The deployable web root — only public files live here
  index.html        Home
  courses.html      SIV / Acro / Cross-Country / Beginner + 2027 dates
  manual.html       The SIV Manual — General Briefing + Exercises
  about.html        About Artoosh
  register.html     Registration form
  contact.html      Contact page + form
  SIV-Manual.pdf    Downloadable manual
  css/ js/ images/
  _headers          Cloudflare Pages cache and security headers

php/                Optional PHP form handlers (unused; not deployed)
package.sh          Builds a zip archive for the legacy host
CLAUDE.md           Working notes and project constraints
```

## Local preview

```bash
python3 -m http.server 8124 --directory sivmaster-site
```

Then open <http://localhost:8124>.

## Deployment

Pushing to `main` deploys automatically via Cloudflare Pages. The build command
is empty and the output directory is `sivmaster-site`.

`package.sh` builds a zip for the previous host and is kept as a fallback.

## The SIV Manual

`manual.html` is the main content page: a General Briefing section and a set of
exercises in teaching order, each labelled Basic or Advanced SIV. The exercises
are deliberately not presented as a numbered checklist — they are a flow, and
not every wing or pilot does every one.

It is written from the instructor's own course material. It exists to spread
knowledge for better safety, not to encourage anyone to try these alone.
