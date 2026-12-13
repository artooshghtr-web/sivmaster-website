# sivmaster.com — website

The live site for SIV Master (Artun "Artoosh" Bayrak, APPI master instructor, Ölüdeniz,
Turkey). Deployed by **pushing to `main`** — Cloudflare Pages builds and publishes it. The old
zip-to-hosting.com.tr route is a fallback only.

## Hard constraint: no build toolchain.

**The hosting serves files only — there is no Node runtime, no npm, and no build step
on the server or in this repo.** Anything added here must run from plain files served
over HTTP.

Do NOT introduce:

- Node / npm / yarn / pnpm, `package.json`, `node_modules`
- Bundlers or transpilers (Vite, webpack, esbuild, Babel, TypeScript compile step)
- Frameworks that need a build (React/JSX, Vue SFCs, Svelte, Next.js, Astro)
- Sass/Less/PostCSS or any CSS that must be compiled

Do use:

- Hand-written HTML, CSS and vanilla JS, edited in place
- CSS custom properties, grid/flex, `@media` — the browser is the only runtime

There was a server-side exception, `php/`: two plain PHP form handlers. They are **no
longer deployed and no longer used** — the forms post to Formspree, and Cloudflare Pages
cannot run PHP at all. They are kept at the repo root as a fallback for the legacy host,
with a `CONTACT_EMAIL_HERE` placeholder instead of a real address (public repo). This
does not open the door to a PHP application.

If a library is genuinely needed, load it from a CDN with a `<script src>` tag pinned to
an exact version, or vendor the single minified file into the repo. Never add a
dependency that requires an install or build step.

## Layout

```
sivmaster-site/          THE WEB ROOT — pure public files, nothing else
  index.html             Home
  courses.html           SIV / Acro / Cross-Country / Beginner + 2027 dates
  manual.html            The SIV Manual — General Briefing + Exercises
  about.html             About Artoosh
  register.html          Registration form
  contact.html           Contact page + form
  SIV-Manual.pdf         Downloadable manual
  css/style.css          All styling, one file
  js/script.js           Mobile menu + form submit behaviour
  images/                Photos
  _headers               Cloudflare Pages cache + security headers

php/                     Optional PHP handlers — UNUSED, not deployed
README.md                Public repo readme
README-setup-notes.txt   Owner-facing setup notes — gitignored
package.sh               Builds the legacy hosting.com.tr zip (fallback)
build/                   Generated archives — gitignored
*.pdf                    Source documents — gitignored
sivmaster-website.zip    Originally delivered archive — gitignored
.claude/launch.json      Local preview config
```

**`sivmaster-site/` is a pure web root.** Every file in it is public. This is
structural, not a convention to remember: `README-setup-notes.txt` and `php/`
were moved to the repo root on 2026-12-12 so that no host — Cloudflare Pages
serves the whole output directory — can ever expose them. Never put anything
non-public back inside `sivmaster-site/`.

`README.txt` is deliberately excluded from the deploy payload: in the web root it would
be publicly readable at `sivmaster.com/README.txt` and would expose the contact email
and form configuration. Keep it out of `PAYLOAD`.

## Local preview

```bash
python3 -m http.server 8124 --directory sivmaster-site
```

Then open http://localhost:8124. (Python is macOS's built-in file server, not a build
tool.) The pages also open directly from `file://`, but relative paths are more reliable
over HTTP.

## Working style: don't package unless asked

**Do not run `./package.sh` or hand over the zip after every edit.** The owner works in
passes — wording, photos, structure — and asks for the archive when he is ready to upload
(told to me 2026-12-07). Make the change, verify it in the local preview, say what
changed, and stop. Build fresh when he asks.

## Building the production archive

```bash
./package.sh
```

Produces `build/sivmaster-site-<YYYYMMDD>.zip`, ready to upload.

What the script does, and why it matters:

1. **Verifies the payload** — every path in `PAYLOAD` must exist, so a renamed or deleted
   asset fails the build instead of shipping a broken page.
2. **Stages a clean copy** into `build/stage/`, so repo-only files (`package.sh`,
   `CLAUDE.md`, `README.txt`, the source PDFs, `build/`, `.claude/`) stay out.
3. **Strips macOS cruft** — `.DS_Store` and `._*` resource forks.
4. **Zips with the site root at the archive root** — `index.html` sits at the top level,
   *not* inside a wrapper folder. The host unpacks the archive straight into
   `public_html`; a nested folder would serve the site at `/sivmaster-site/` or 404.
5. **Prints the manifest** (`unzip -l`) so the contents can be checked before upload.

### Adding new files to the deploy

`PAYLOAD` in `package.sh` is an explicit allowlist — nothing is globbed in. A new page or
asset folder must be added there or it will not reach the server.

### Checklist before uploading

- `./package.sh` completes without error
- The manifest lists `index.html` at the top level
- The manifest contains no `README.txt`, `.claude/`, `build/`, `package.sh` or `*.pdf`
- The manual has been checked at a narrow width (maneuver rows reflow below 560px)

## The SIV Manual (manual.html)

The main content page. **Two sections only: General Briefing and Exercises.** The owner
removed the Basic / Intermediate / Advanced *section* structure on 2026-09-23 — do not
reintroduce section headings or per-level numbering, and never frame the exercises as a
fixed count or a checklist (the `.notlist` block says why; keep it).

On 2026-12-07 he asked for the course to be explained as **Basic SIV / Advanced SIV**.
That is done with a `.siv-level` pill on each exercise (`basic` = blue, `adv` = red) plus
the `.levels-explain` box before the exercise list — labels, not sections. The flow order
already puts the basics first (01–08 Basic, 09–15 Advanced), so nothing is regrouped. The
split follows the APPI SIV Pilot form.

**Fifteen exercises**, ids `m1`–`m15`, each a `<details class="maneuver">` block. The
order is the owner's teaching flow — each builds on the one before, and the "Exercises you
need first" lists cross-reference earlier entries, so reordering breaks those references.

**Every exercise uses the same five-part shape.** Do not deviate — the owner asked for it
explicitly so he can review them uniformly:

1. `<h4>What is …?</h4>` — definition, plus optional `.glider-note` for wing dependence
2. `<h4>What to know before you do it</h4>` — bullets; optional `.mandatory-box` for a
   non-negotiable rule (used on 04, 06, 15)
3. `<h4>Exercises you need first</h4>` — ordered list, or a sentence when there are none
4. `<h4>The risks</h4>` — bullets
5. `<h4>What I need to see</h4>` — his pass criteria, where he has given them; then a
   `.gain-box` for what the pilot gains

There is deliberately **no "how to fly it" section** — the owner is writing that detail
himself and it will be added later.

Content provenance, so future edits keep the sources straight:

- **Maneuver text** (requirement / exercise / risk, level, category, risk rating) comes
  from `SIV-Maneuvers-Guide_1.pdf`.
- **Extra teaching notes** on maneuvers 02, 03 and 04, plus the speed-bar sequencing on
  05, come from `Paragliding_Maneuver_Syllabus.pdf` (the instructor's own syllabus).
- **Pitch-control failure modes** (over-piloting / shy-piloting) and the mandatory
  speed-bar sequence come from `siv_pilot_handbook.pdf`.
- `Screenshot 2025-11-16 at 20.15.54 3.pdf` is the official APPI SIV Pilot assessment
  form (v2.1) — theoretical knowledge, mental state, and the basic/optional/advanced
  exercise lists. **Not yet represented on the site.**

Risk chip classes are `low`, `moderate`, `high`; colours come from the `--risk-*`
variables in `css/style.css`.

## Owner review — round 2 applied (2026-12-07)

- **B-line stall deleted.** Exercise removed, remaining ones renumbered 01–15
  (ids `m1`–`m15`). It was also the example in the `.notlist` block ("many modern gliders
  will not give a proper B-line stall"); that sentence was rewritten to make the same
  point generically. No B-line references remain.
- **Basic SIV / Advanced SIV labelling added** — see the manual section above.

## Owner review — round 1 applied (2026-10-03)

He read the proof and gave three corrections, all applied:

1. **Spiral prerequisites** are now Pitch control, Roll and 360–360 dive, with the word
   **mastered** — "not just tried once". Active piloting dropped from that list (it is
   already a bullet under "What to know before you do it").
2. **Parachutal stall deleted.** The exercise is gone and the remaining entries were
   renumbered 01–16 (ids `m1`–`m16`). Spin's prerequisite list now reads Full stall,
   Side collapse. The one surviving mention is in the B-line stall's risks — a wing left
   "hung in a parachutal stall" — which is a *state*, not the deleted exercise. Keep it.
3. **No maneuver is to be called difficult.** He said so explicitly: do not rank exercises
   by difficulty anywhere on the site. Removed "the most demanding version…" from
   Wingovers and "makes every earlier one feel small" from Full stall. Watch for this
   wording creeping back in.
   Also: **the stall comes before the spins** — a spin is a stall, so the stalled wing has
   to come first. Full stall (12) sits ahead of Spin (13) and Dynamic spin (14), and the
   Full stall entry states the reason.

## Next up (paused 2026-09-23)

**The owner is reading the manual through, exercise by exercise.** He has the proof at
`build/SIV-Manual-review.pdf` (31 pages, everything expanded). Expect marked-up
corrections next — apply them, do not pre-emptively rewrite.

**Full archive built and handed over 2026-12-12** —
`build/sivmaster-site-20261212.zip` (1.8 MB, 20 files). By this point every page, the
stylesheet, three new images (`siv-course.jpg`, `acro-course.jpg`, `artoosh-portrait.jpg`)
and `SIV-Manual.pdf` differ from `sivmaster-website.zip`, so the two-file shortcut no
longer applies — the whole archive goes up. See "Deploying" below.

Open questions put to him, still unanswered:

- **Symmetric (05) vs front (06) collapse are separate entries.** His handbook calls it
  "Symmetric (Frontal) Collapse" — one thing — while the maneuvers guide splits them
  (symmetric = both A-risers at trim; front = A+B on the bar). Both entries were kept
  rather than merged, because merging is a teaching decision. Awaiting his call.
- **Autorotation (11)** — he has not yet said whether to keep it. It still carries the
  `.pending-box`.
- **The "What you gain" boxes** are written by me in the spirit of his Spiral one; only
  Spiral's is his own words. Flagged to him as the most likely thing to not sound like him.
- **Autorotation (11)** is deliberately thin — only what his own documents support, with a
  `.pending-box` saying the detail is still being written. Do not invent technique here.

Waiting on the owner:

0. **Diagrams.** The two SVG diagrams in `manual.html` — the three profiles (`#b1a`) and
   the pitch motion curve (`#b1b`) — are temporary. He is redrawing both (generating them
   with Gemini) and will send images. Do not invest further effort in the SVGs. When his
   files arrive, drop them into `sivmaster-site/images/` and replace the whole
   `<figure class="diagram">` block with:

   ```html
   <figure class="diagram">
     <img src="images/NAME.png" alt="...">
     <figcaption>...</figcaption>
   </figure>
   ```

   `images` is already in `PAYLOAD`, and `.diagram img` needs no new CSS.

1. **Photos.** Six spots still show a dashed "Photo coming soon" box. Replace the
   `<div class="media-placeholder">...</div>` with `<img src="images/NAME.jpg" alt="...">`
   and drop the file in `sivmaster-site/images/` (JPG or WebP, under ~400KB):

   | File | Line | Section |
   |---|---|---|
   | `courses.html` | 49 | Courses page hero |
   | `courses.html` | 80 | SIV Courses |
   | `courses.html` | 109 | Acro Courses |
   | `courses.html` | 137 | Cross-Country Courses |
   | `index.html` | 118 | Beginner Courses |
   | `contact.html` | 93 | Contact page |

   Two spots are already filled: `images/hero-flight.jpg` (home hero) and
   `images/about-portrait.jpg` (About page).

2. **More changes**, unspecified — the owner said they would come back with them.

3. **The APPI assessment form is still not on the site.** `Screenshot 2025-11-16 at
   20.15.54 3.pdf` is the official APPI SIV Pilot form v2.1: theoretical knowledge,
   six mental-state criteria assessed at Basic and Advanced level, and the
   basic / optional-basic / advanced / optional-advanced exercise lists. It is
   assessment structure rather than maneuver content, so it does not belong in
   `manual.html` — it would suit a new page.

4. **Mobile header overlap** was handed to a separate session (see Known issues). That
   session edits `css/style.css`, the same file the manual rewrite touched. Rebuild with
   `./package.sh` after it lands so both changes ship in one archive.

## Repository and hosting

Git repo since 2026-12-12. GitHub account `artooshghtr-web` (credentials in the macOS
keychain; the sibling project `sky-turkey-site/` uses the same account and is a separate
repo, gitignored here).

**The repo is PUBLIC.** Before adding a file, check it is safe to publish. The source
PDFs, `README-setup-notes.txt` and the original zip are gitignored for this reason. The
owner's phone and email already appear in the site footer, so they are not new exposure —
but do not add anything further.

### The downloadable PDF is withdrawn (2026-12-12)

The owner is re-reading the manual and wants changes before it goes out, so the download
offer was removed: the `.download-card` block in `manual.html` and the `.course-download`
line in `courses.html`. `SIV-Manual.pdf` was moved out of the web root to
`build/SIV-Manual-draft.pdf` (gitignored) and dropped from `PAYLOAD`, so it is not
served, not in the public repo, and not reachable by guessing the URL.

The `.download-card` CSS and the `/SIV-Manual.pdf` rule in `_headers` were left in place
for when it returns. To restore: regenerate the PDF, put it back in `sivmaster-site/`,
re-add it to `PAYLOAD`, and restore the two markup blocks from git history
(commit before this one).

### The forms (working since 2026-12-13)

Both `register.html` and `contact.html` post to **`https://formspree.io/f/xwlbobay`**
(the owner's own Formspree account). Each carries a hidden `_subject` so the two are
distinguishable in the inbox:

| Page | `_subject` |
|---|---|
| `register.html` | New SIV Master registration |
| `contact.html` | Contact message from sivmaster.com |

Verified end to end on the live site: a browser submission stays on the page, shows the
success message, and arrives in the Formspree inbox.

**Formspree's spam filter is real.** A `curl` POST with obvious test content went
straight to the Spam tab. A genuine browser submission landed in the Inbox. If the owner
ever says "nobody is booking", **check the Spam tab in the Formspree dashboard before
assuming the form is broken.**

Free tier: 50 submissions a month. Both forms share one endpoint, so they share that
allowance.

`js/script.js` still detects a `YOUR_FORM_ID` action and, instead of posting to a dead
endpoint, turns the answers into a prefilled email plus a phone link (`showManualFallback`).
That is a safety net now, not the active path — it means a misconfigured endpoint can
never silently swallow a booking again.

Worth raising: the site advertises a personal Gmail in the footer, while the domain has
working email (MX on hosting.com.tr). An `info@sivmaster.com` address would be tidier.

## Deploying

Target: **Cloudflare Pages**, deploying from GitHub on push to `main`.

- Build command: *(empty — there is no build)*
- Build output directory: `sivmaster-site`
- Framework preset: none

Cutover is staged (owner's choice, 2026-12-12): deploy to the free `*.pages.dev` URL
first and verify, and only then move DNS. **sivmaster.com stays on hosting.com.tr until
that check passes.**

### Live infrastructure (set up 2026-12-13)

| Thing | Value |
|---|---|
| GitHub | `artooshghtr-web/sivmaster-website` (public) |
| Cloudflare account | Artooshghtr@gmail.com, id `6a0080f57762ee46fea81297b739df40` |
| Pages project | `sivmaster-website`, output dir `sivmaster-site`, branch `main` |
| Zone id | `d196db5b20d59e7e9b1d3886a0b1d839` |
| Cloudflare nameservers | `chuck.ns.cloudflare.com`, `heather.ns.cloudflare.com` |

**`*.pages.dev` is blocked by Turkish ISPs.** Verified 2026-12-13: Turkcell
Superonline returns `213.14.227.50` for any `*.pages.dev` name, and the block follows
the hostname (TLS SNI), not the IP — the same Cloudflare IP serves `www.cloudflare.com`
fine. Consequences:

- The owner cannot open the `.pages.dev` preview from Turkey. Don't send him those links.
- **Branch preview deployments are therefore useless to him** — they are all
  `*.pages.dev` subdomains. Review changes in the local preview instead.
- The custom domain `sivmaster.com` is unaffected and works normally.

**The owner's own router served stale DNS for hours after the cutover** (2026-12-13).
It kept answering `77.245.159.13` — the old host — while Cloudflare's nameservers,
1.1.1.1 and 8.8.8.8 all returned the new addresses. Flushing the Mac's cache did not
help, because the Mac just re-asked the router. He now has Wi-Fi DNS set to
`1.1.1.1 8.8.8.8` and sees changes immediately.

**So: when he reports that a change "isn't showing", do not assume the deploy failed.**
Check what the live site actually serves, bypassing local DNS:

```bash
curl -s --resolve sivmaster.com:443:172.67.152.72 https://sivmaster.com/ | grep -o 'SOMETHING'
```

This cost two rounds of confusion over the `100+ Courses taught` change — the site had
been correct the whole time.

The zone was imported as an exact copy of the hosting.com.tr records, with **every record
set to DNS-only (grey cloud)** so that the nameserver switch changes nothing. Verified
record-for-record against `ns1.hosting.com.tr` before cutover.

### LIVE ON CLOUDFLARE PAGES (2026-12-13)

**sivmaster.com is now served by Cloudflare Pages. Pushing to `main` deploys it.**
There is no zip step any more. `package.sh` is kept only as a fallback.

Apex and `www` are proxied CNAMEs to `sivmaster-website.pages.dev` (orange cloud —
Pages requires the proxy). Everything else stays DNS-only so mail keeps working.

Two things found and fixed at cutover, worth remembering:

1. **Pages strips `.html`.** `/courses.html` 308-redirects to `/courses`. Links still
   work, but every internal link costs a redirect because they all end in `.html`.
   Not fixed — changing them is a content decision. Live URLs are the extensionless ones.
2. **Unknown paths returned the home page with HTTP 200**, so `/anything.pdf` looked
   like a real page to search engines. Fixed by adding `404.html`, which Pages picks up
   automatically. It is in `PAYLOAD` too.

**Cache purging.** The CDN honours `_headers`, so a wrong response can stick at the edge
for as long as its rule says. If something stale is being served, purge from the
dashboard (Caching → Configuration → Purge Everything). This bit us once: the
`/SIV-Manual.pdf` rule kept a bad 200 alive after the 404 fix had already deployed.

### DNS cutover DONE (2026-12-13)

Nameservers were changed at hosting.com.tr to `chuck.ns.cloudflare.com` /
`heather.ns.cloudflare.com`. The registry picked it up within minutes and Cloudflare is
now authoritative. Verified immediately after:

- MX, `mail` A, SPF, DKIM, DMARC all answering correctly from Cloudflare
- `mail.sivmaster.com:993` (IMAP) still reachable — mail server live
- web / www / webmail / cpanel still `77.245.159.13`
- `https://sivmaster.com` still HTTP 200

In the hosting.com.tr panel the checkbox **"İnternet sitem Hosting.com.tr'de çalışıyor"
must stay unticked** — ticking it resets the nameservers back to theirs.

**The website is still served by hosting.com.tr.** The last step — adding `sivmaster.com`
and `www` as custom domains on the Pages project — has NOT been done yet.

### DNS — original records, for reference / rollback

`sivmaster.com` carries live email. Nameservers are `ns1/ns2.hosting.com.tr`; registrar
is Realtime Register. Web, mail, webmail, cpanel and ftp all point at `77.245.159.13`.
Moving nameservers to Cloudflare **without recreating these first will kill his email**:

| Type | Name | Value |
|---|---|---|
| MX | `@` | `mail.sivmaster.com` (priority 10) |
| A | `mail` | `77.245.159.13` (DNS-only, grey cloud) |
| A | `webmail` | `77.245.159.13` (DNS-only, grey cloud) |
| A | `ftp` | `77.245.159.13` (DNS-only, grey cloud) |
| A | `cpanel` | `77.245.159.13` (DNS-only, grey cloud) |
| TXT | `@` | `v=spf1 +a +mx include:_spf.hosting.com.tr -all` |
| TXT | `_dmarc` | `v=DMARC1; p=none;` |

The mail-related A records must stay **DNS-only** (grey cloud, not proxied) — proxying
them through Cloudflare breaks mail delivery.

### Legacy path (hosting.com.tr)

Still available as a fallback while the cutover is staged.

### Zip upload

Run `./package.sh`, then in the hosting.com.tr control panel:

1. **File Manager → `public_html`** (the web root — it already holds `index.html`).
2. **Upload** the zip from `build/`.
3. **Extract** it *in place*, choosing **overwrite**. The archive root is the site root,
   so files land directly in `public_html/`, not in a subfolder.
4. **Delete the zip from the server** — otherwise it is downloadable at
   `sivmaster.com/sivmaster-site-<date>.zip`.
5. Hard-refresh (Cmd+Shift+R / Ctrl+F5) and check the home page, the manual, and the
   PDF link.

Extracting over the top only overwrites and adds; it never deletes. A file removed from
the repo stays on the server until deleted by hand.

### Cache busting

LiteSpeed sends `cache-control: public, max-age=604800` — a week. `style.css` is
therefore linked as `style.css?v=YYYYMMDD` on all six pages. **Bump that stamp whenever
`css/style.css` changes**, or returning visitors keep the old stylesheet and the page
renders with styles missing (this is what produced the giant warning triangle on
2026-12-03). Current stamp: `20261212`.

`js/script.js` is versioned the same way (`?v=YYYYMMDD`, currently `20261213`) — **bump
it whenever the JS changes.** `_headers` caches `/js/*` for a day, so without the bump a
JavaScript fix can take 24 hours to reach a returning visitor. This was a real bug: it
silently hid a form fix during testing on 2026-12-13.

```bash
sed -i '' 's/style\.css?v=[0-9]*/style.css?v='"$(date +%Y%m%d)"'/g' sivmaster-site/*.html
```

HTML files are not cache-busted, so a page can also lag by up to a week for someone who
visited recently. Nothing to do about it short of host-level cache rules.

## Known issues (pre-existing, not yet fixed)

None currently open.

Fixed: the mobile header overlap, where the "Book a Course" button sat on top of the
"SIV Master" brand text. The `@media (max-width: 880px)` block hid `.nav-cta .btn-primary`,
but the header button is `.btn btn-sky`, so the rule never matched. The button is now
hidden below 560px (the hamburger menu carries the Registration link), and `.nav` has a
`gap` with a non-shrinking `.nav-cta` so the two can no longer collide.

## External dependency

Every page loads Inter and Poppins from Google Fonts. It degrades cleanly to system
fonts. To remove the third-party request, download the woff2 files into a `fonts/`
directory, replace the `<link>` with local `@font-face` rules, and add `fonts` to
`PAYLOAD`.
