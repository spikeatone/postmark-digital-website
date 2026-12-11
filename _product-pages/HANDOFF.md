# HANDOFF: SEO product pages (start here)

> **New session? Read this first.** It is the current state and what to do next for Postmark Digital's SEO
> product pages. How the system works is in [`README.md`](./README.md) (same folder). This `_` folder is never
> published by GitHub Pages; the repo's ROOT `README.md` *is* public (postmarkdigital.com/README.md), so keep
> anything internal out of the root. **Commit this file with your changes and update §3/§5 in the same commit.**

**Last updated:** 2026-12-06: FC brought to 1.14, Airline to 2.0.5 and Vineyard to 1.5, in every language. Owned by the "SEO pages for app store traffic"
sessions, which took over from the "AA product page SEO strategy" session on 2026-10-07.

**Start the session in `~/Architect Universe/~App Marketing`**: the preview config (`.claude/launch.json`) and the
project memory (`seo-product-pages.md`, `fc-league-logos-accepted-risk.md`) live there. Work on the website by
absolute path.

---

## 1. What this is

One SEO landing page per app at `postmarkdigital.com/<slug>/`, plus `/<lang>/<slug>/` translations. Their **only
job is Google traffic → App Store downloads.** Every App Store link carries `?pt=129166608&ct=pmd-web-<slug>[-<lang>]&mt=8`,
so web-driven downloads show in App Store Connect ▸ Analytics ▸ Acquisition ▸ Campaigns (needs ≥5 accounts to display).

## 2. Where it lives

| | |
|---|---|
| Repo | `spikeatone/postmark-digital-website` (GitHub Pages from `main`, custom domain via `CNAME`; deploys ~40-80 s after a push) |
| Working copy | `~/Architect Universe/Postmark Digital/website-airline-architect`: a **git worktree** of the main checkout (shared `.git`), branch **`product-pages-va-fc`** tracking `origin/main`. Other sessions push to `main` too (the Sandals and Jamaica pages), so it is often behind: fast-forward before editing. `git status -sb` showing "ahead N" means a commit still has to be pushed |
| Main checkout | `~/Architect Universe/Postmark Digital/website` is BEHIND and has an untracked `assets/logo-on-dark.png` that is **not ours**: don't commit, stash, clean or delete it |
| Push rule | **Claude pushes** (Spike, 8 Dec 2026: "push the changes when done. I do not want to do manual pushes"). Once a change Spike asked for or approved is committed and checked: `git fetch`, then `git push origin product-pages-va-fc:main` (never force), then confirm live with `curl`. This covers the product pages on this site only; copy drafts still need Spike's approval first |
| Support/privacy sites | `spikeatone/airline-architect`, `fc-architect`, `vineyard-architect` (github.io). Pushes there went through when the designer asked. Airline's has a hand-kept local copy at `~/Architect Universe/Airline Architect/Website/` that must stay identical; Vineyard's is a clone at `~/Architect Universe/Vineyard Architect/Website/` |
| Preview | `.claude/launch.json` in `~App Marketing` → `product-pages` (python http.server on **8790**, serving the worktree). Port 8765 is the Apple Ads server: don't use it |
| Hand-edited files | The homepage `/index.html`, and in `/fruition/` the files `privacy.html` and `support/`. **Only `/fruition/index.html` and `/fruition/img/` are generated.** Never regenerate or delete the others |

**No widows** (Spike, 8 Dec): `no_widows()` in build.py ties the last 2 or 3 words of every heading, paragraph and list item with `&nbsp;`, and product.css sets `text-wrap`. Write JSON copy normally.

**The change loop:** `git fetch && git rebase origin/main` (a session elsewhere may have pushed) → edit JSON,
template or CSS → build → `git status --short` shows only the pages you meant (build.py rewrites every page +
`sitemap.xml`; English-only pages should be byte-identical after template changes, so diff them) → preview on 8790 →
run the checks in §7 → commit, with this HANDOFF updated → push → confirm the live pages with `curl`.

## 3. Live pages (8 Oct 2026)

| App | Pages | Notes |
|---|---|---|
| Airline Architect `6790569697` | `/airline-architect/`, `/de/airline-architect/` | **Copy and screenshots are 2.0.5** (6 Dec, both languages). **English copy rewritten and approved by Spike 7 Dec**; German was rewritten natively from it the same day. They state $6.99 and 7,99 €: update both when the founding price ends. All 23 of its 4-5★ reviews (6 Dec): 13 in full (translated on German) and 10 as stars and name only (§6). **4.4/5 from 30 US ratings** on English, **4.1/5 from 10 DE ratings** on German (first shown 6 Dec). Reviewers can edit a review: ASC then REPLACES it (new id, old one gone), so on each refresh check every page review id still exists in ASC (Kylie2412, 12 Oct) |
| FC Architect `6798026159` | `/fc-architect/` + `/de/ /fr/ /it/ /es/ /pt/ /nl/fc-architect/` | pt = **European** Portuguese (`"locale": "pt-PT"`). All 6 of its 4-5★ reviews (19 Oct): 3 in full (2 US, 1 DE, translated on every page) and 3 as stars and name only; no average (no storefront has 10+). **Rescue loan updated for 1.15** (live 8 Dec, checked in code at 1788f0c): it covers the money the club is short and leaves 26 weeks of wages on top, 10% interest over FIVE seasons, one window without signings, once per club. Never write that it "pays what your club owes": a debt-ridden start still repays its own debt. The rest of the copy was checked against the 1.15 diff and needed no change. **English copy rewritten and approved by Spike 7 Dec** (drafts and side-by-side for the other pages in `~App Marketing/seo-copy/`); All 6 translations were rewritten natively from it the same day, with the local price (7,99 €). French says "vous" since then (Spike's choice, to match the app and the store). The English page states the US price ($6.99): update it when the founding price ends. **Copy reflects 1.14** (6 Dec): the 3D live match is the second highlight, with the rescue loan, the rule that top-flight clubs don't sell, the one-statement Finance screen, the top bar and iPhone Duo. The iPad shot is the 3D live match (`iPad 13-inch/[<lang>/]11-updated-game-sim.png`), because the 1.14 Club screen is half empty on iPad. The finance, stadium and kit shots are our own captures of 1.14 in `FC Architect/App Store/Website 1.14/<lang>/`, because the store set has no current ones; reshoot them when those screens change (Debug simulator build of the release commit, `-uiFoundDemo -unlockPro -uiLeague <code> -uiPlayed 12 -uiTab finance` or `stadium`, and `-uiKitDesigner`; nl finance uses `-uiPlayed 6` so cash isn't €0). Checked in code, stricter than the store text: the player's club is promoted or relegated on final position alone, so never claim play-offs (removed from all 7 pages 7 Dec; the App Store text had it wrong); the live match has no top bar, figures wear the kit's two main colours but not its pattern, and the loan's signing ban is one window, which can be the current one. From 1.10: a "Bid for players at rival clubs" row with each language's own `17-rival-bid.png`, world cards for the 4 scout levels and the 20-player squads, and a "sign players from other clubs" FAQ. Bid-shot alts name no player: generated names collide with real ones (it "Chiesa", es "Isco", pt "Vitinha"). The de/fr/es/pt/nl bid shots show the league name as in-app text (no logo), as the starting-situation shot already did |
| Vineyard Architect `6794776474` | `/vineyard-architect/` | English only (the app is English only). No written reviews yet. **English copy rewritten and approved by Spike 11 Dec** (draft in `~App Marketing/seo-copy/drafts/`). **Copy and screenshots are 1.5** (6 Dec): season photos, the bell for decisions, autumn vines, labels wrapped on the bottle, blending and the vintage report. The map, season, design and label shots are our own captures of 1.5 in `Vineyard Architect/Screenshots/website-1.5/`; the rest are the store raws in `raw-2026-11-20-1.5/`. Capture recipe: Debug simulator build of the release commit, `Iso Experiments/tools/source_save_with_layout.json` copied in as `vineyard-save-0.json`, `-loadSlot 0 -unlockPro -hasSeenDesignTour_v1 YES` plus `-startTab design -vineStage autumn -drawerClosed -designCamera 1.6,0.5,0.45`, or `-startTab grow -showSeason leafFall`. `main` already holds unshipped 2.0 work: refresh again when 2.0 is live |
| Fruition `6794896515` | `/fruition/`, `/es/fruition/` (Latin American), `/pt/fruition/` (Brazilian) | Non-game (`schemaType`, `applicationCategory`, own CTA labels). Support moved to `/fruition/support/`; `/fruition/` itself stays the ASC support URL (all 9 locales) until the next version; `/fruition/privacy.html` is hard-coded in the app (`PaywallView.swift:31`) |
| **Cruise Line Architect** `6801638890` (LIVE 11 Dec 2026, 1.0 build 24: badges, Smart App Banner and the homepage App Store badge on since launch day; numbers re-checked against edf5d07. Older notes follow) | `_product-pages/drafts/cruise-line-architect/` (preview at `localhost:8790/_product-pages/drafts/cruise-line-architect/`) | Built 1 Nov from the release audit's App Store drafts (`CruiseLineArchitect/docs/appstore/`); facts and sources in `_comment_facts`. 8 raw iPhone + 1 iPad shot from `Cruise Line Architect/App Store/`. Icon rendered from `AppIcon.icon` with Icon Composer's `ictool`. Hero: the designer's Midjourney key art `Resources/Hero/CLA-hero.png` (1 Nov); page background `#04131F` matches its left edge. Never name a real cruise line. **Launch day:** delete `"draft"`, re-check the numbers against the submitted build, rebuild, homepage card via the website-assets session, push, request indexing; ASC's marketing URL is planned as `/cruise-line-architect/` |
| **Fess** `6817002862` (DRAFT) | not published: `"draft": true` builds it into `_product-pages/drafts/fess/` (gitignored; preview at `localhost:8790/_product-pages/drafts/fess/`), outside the sitemap | Party game, not Architect; the Fess sessions own the app (read its repo only). **Hold until it's live in BOTH stores** (12 Oct: App Store 1.0 Prepare for Submission; Play internal testing). First page with a **Google Play badge** (`playStoreUrl`; Google's PNG, trimmed to the artwork and shown at the App Store badge's height; the footer adds Google's trademark line; the header button jumps to `#download`) and a **Play on the Web** badge (`webUrl` → playfess.com; the homepage's `use-it-on-the-web.svg`); on phones the badges shrink to 44px so two share a row, no pricing section and no `offers` in JSON-LD (`colorScheme: light` exists in build.py but Fess ended up dark, like the others). Owner copy rules from Fess `listing/listing.json`: no prices, no "free", no deck names or card counts. **Hero:** the designer's Midjourney image `Fess/Hero/Fess-hero.png` (12 Oct; rooftop, three friends, string lights; prompt asked for a photo look, `--style raw --s 100`, three faces in three-quarter profile, because painterly prompts gave bad AI faces); the dark teal theme is sampled from its left edge so the fade has no seam. **Screenshots:** 7 raw iPhone 6.9" captures (1320x2868) made by the Fess iOS station via Fess Sous on 12 Oct, read in place from `Fess/App Store/iPhone 6.9-inch/` (untracked in the Fess repo; they double as App Store 1.0 shots; 1-home.png unused). **Copy the designer asked for that breaks Fess's listing rules:** 'friends can play for free using the app' and a '15 different decks' stat (the designer's launch plan, 12 Oct: 12 adult + 3 family; 9 live that day, 6 adult + 3 family). **Launch day:** confirm the deck count, delete `"draft"`, check `appStoreUrl`/`playStoreUrl` open the live listings, rebuild, add a `/fess/` link to the homepage's Fess block (`fa7e311`, 12 Oct, no link yet; the homepage belongs to the "Postmark Digital website assets" session, so ask that session), push, request indexing |

Sitemap: 16 URLs (3 hand-written + 13 product pages). Homepage cards link each app's page. Pages link
`/assets/product.css?v=<content hash>` (since `500e83e`), so new HTML never meets a cached old stylesheet.

**Known, deliberate:** hreflang uses the bare language (`pt`, `es`) even where the content is regional (FC pt =
pt-PT; Fruition pt = pt-BR, es = LatAm with `og:locale` es_ES). That's fine while each slug has one variant per
language; revisit only before adding a second variant.

## 4. Scheduled tasks

Sidebar ▸ Scheduled. They run only while the Claude app is open; a missed run fires at the next launch. The prompts
are in `~/.claude/scheduled-tasks/<name>/SKILL.md`. Read results there (or with the scheduled-tasks `list_task_runs`
tool); if a run never happened, run it again (`run_scheduled_task`) or follow its SKILL.md by hand.

**Scheduled runs that use Chrome stall on a permission prompt** (both GSC tasks did, a few seconds in). When the
designer wants a run done now, stop the stalled session and do its SKILL.md steps from an interactive session.

1. **`gsc-index-pt-fruition`**: DONE 9 Oct by hand (the 9:00 run stalled and was stopped). "Indexing requested" for
   `/pt/fruition/` and `/de/airline-architect/` (both "not on Google" before) and a re-crawl of `/fc-architect/` (1.10).
2. **`gsc-recheck-product-pages`**: DONE 12 Oct by hand (the 10 Oct run stalled and was stopped). **All 13 product
   pages are indexed**, each with Google-selected canonical = itself (every translation included). Last crawls:
   `/airline-architect/` and `/vineyard-architect/` 7 Oct; `/fruition/` 8 Oct 00:17 (the crawled copy IS the product
   page); the 6 FC translations and `/es/fruition/` 8 Oct, **before the FC 1.10 copy went live**; `/de/airline-architect/`
   and `/pt/fruition/` 9 Oct (after the requests); `/fc-architect/` 10 Oct (has 1.10). Sitemap: **Success**, but last
   read 7 Oct with 6 discovered pages (Google hasn't re-read the 16-URL version; several pages show "Temporary
   processing error" under Discovery ▸ Sitemaps). Not resubmitted: that needs the designer's OK.
   **12 Oct email "New reason: Alternate page with proper canonical tag" is expected, not a fault.** Every page's
   canonical is itself and nothing on the site links to a duplicate; GitHub Pages also serves `/<page>/index.html` and
   `/<page>/?anything` (200, same HTML), so Google files those as alternates of the clean URL. Act only if a clean URL
   from the sitemap ever shows under that reason in Indexing ▸ Pages (the report still read 8 Oct data on 12 Oct).

Search Console property: `sc-domain:postmarkdigital.com`. Use **Claude in Chrome** (the designer's signed-in Chrome);
the built-in browser pane is not signed in to Google, and never enter a password. **Read URL Inspection results from
screenshots/zooms, not `get_page_text`:** the page keeps hidden copies of earlier results, and the text read mixed
two pages' crawl dates and canonicals. Indexed results start collapsed: click the "Page indexing" row to see the crawl
date and canonicals.

## 5. Next actions, ranked

1. **First impressions.** Read 19 Oct (Search Console, last 28 days, whole site): 3 clicks, 65 impressions, CTR 4.6%, average position 7.2. Clicks: `/` 1, `/airline-architect/` 1, `/foundry/` 1. Impressions (position): `/` 32 (5.8), `/airline-architect/` 13 (5.5), `/fruition/` 11 (16.5), `/fc-architect/` 9 (4.1), `/foundry/` 9 (2.0), `/vineyard-architect/` 3 (4.3), translations 2-3 each (positions 1-5). Only 4 queries shown, 1 impression each ('postmark games' 6, 'airline architect' 8, 'digital postmark' 34, 'fruition.net company overview' 88): Google hides the rest as too rare. Cloudflare Web Analytics was signed out in Chrome. Next reads: 2 Nov (Search Console + Cloudflare); from about 19 Oct, read Search Console ▸ Performance ▸ Pages
   for impressions and clicks per page, and ASC ▸ Analytics ▸ Campaigns for `pmd-web-*` downloads. Optional, if the
   designer says so: request re-crawls of the 6 FC translations (indexed copies predate 1.10) and resubmit the sitemap.
2. **Fix the stalled scheduled tasks' Chrome prompt** if the designer wants unattended runs (§4): open a stalled run
   and approve its prompt once, so later runs of that task don't pause.
3. **ASC marketing URLs.** They can't be edited on a READY_FOR_SALE version (HTTP 409).
   - **Target (confirm with the designer):** each locale's `marketingUrl` = that language's page if one exists,
     else the English page.
   - **FC:** en-US is set on 1.10 (ASC appStoreVersion `2b48a958-d02c-45d1-90ec-3a9139b5e13b`). de-DE, fr-FR, it,
     es-ES, nl-NL and pt-PT are empty: set them to the `/de/`… `/pt/fc-architect/` pages on FC's next version,
     through the FC session.
   - **Airline:** handed to the "AA 1.13.1 and 1.14" session (rides 1.13.1). Confirm, and ask for de-DE → `/de/airline-architect/`.
   - **Vineyard and Fruition:** set on each app's next version. Fruition's **supportUrl** should become
     `https://postmarkdigital.com/fruition/support/` then too.
   - **Reaching the sessions:** use ListAgents/SendMessage by name. If they aren't running, check the field
     yourself: `cd ~/Architect\ Universe/~PostmarkOps/ASCTools && python3 asc.py GET "/v1/apps/<id>/appStoreVersions?limit=3"`,
     then that version's `appStoreVersionLocalizations`.
4. **Native-speaker reads** of the translated pages and reviews (de, fr, it, es, pt-PT, nl, LatAm es, pt-BR) **before
   pointing ads, ASC marketing URLs or other links at them**. They're already live and indexed. Agents wrote and
   reviewed them; no human has (that includes the FC 1.10 additions of 8 Oct). Who does the reads is the designer's
   call; don't commission anything.
5. **Refresh reviews** about monthly, and after each release. New 4-5★ reviews appear, and an average turns on once a
   storefront reaches 10 ratings. Recipe in §7.
6. **Measure before adding more** (around 5 Nov 2026): compare Search Console ▸ Performance for the translations
   against their English twins. Candidates:
   - **Fruition in French and Simplified Chinese** (the app ships both). zh-Hans also needs a `zh-Hans` UI entry,
     Apple's Chinese badge (download needs the designer's OK) and a folder choice (`/zh-hans/`).
   - **Airline in more languages:** the app ships English and German only, so the listing language would lag.
   - **Long-tail guide pages,** e.g. "leasing vs buying aircraft".

**Whenever any app ships a version:** re-check that page's `_comment_facts` numbers against the new code and live
listing; refresh screenshots if the listing changed; refresh reviews; confirm the marketing URL. Recipe used for FC
1.10: `git diff --stat <last version bump>..<new version bump> -- <AppFolder>` and the app's `CHANGELOG.md` give the
new features; confirm each number in the code; write the English copy; then one translator subagent per language
(insert-only edits to its own JSON, alt text from its own screenshot), then one native-reviewer subagent per language;
then one build.

## 6. Decisions and rules (keep unless the designer changes them)

- **Facts come from the app's CODE and the LIVE listing.** Record sources in each JSON's `_comment_facts`. Docs drift:
  Airline's docs said 380/447 airports, but the code and listing said 469. Don't advertise features that are merged
  but not shipped: FC 1.10's bids and scouts were left out until 1.10 went live on 8 Oct.
- **SEO:**
  - full-brand slug URLs on the studio domain;
  - raw (unframed) screenshots, with alt text describing what's actually on screen;
  - Organization + WebPage + VideoGame/MobileApplication + FAQPage JSON-LD;
  - **never aggregateRating or Review markup** (the ratings come from the App Store, and Google forbids that).
- **Copy:**
  - plain, specific; an em dash only where the grammar needs one, such as an aside (Spike, 7 Dec: "He'll drop one division to join you—but not two—and top-flight clubs don't sell"), set without spaces;
  - real aircraft names are approved; club and league names are for identification only;
  - keep top-flight league trademarks (Premier League, Bundesliga, LaLiga, Serie A, Ligue 1, Eredivisie, Liga Portugal) out of titles and headings;
  - never show league logos. FC ships real league logos in the app, and the designer accepted that risk on 7 Oct.
    Don't re-raise it unless there's a complaint, an App Review 5.2.1 note, or a new FC release that touches the
    welcome map or league picker.
- **Fruition:**
  - no health, wellness or therapy claims, and no weight or sleep examples;
  - don't lead with AI (the owner's call, 24 Aug), but the FAQ discloses Claude honestly;
  - prices appear in USD on the English page only.
- **Reviews section.** `build.py` enforces:
  - 4-5★ only (a lower rating fails the build);
  - the average is Apple's real figure for the page's storefront, shown only with 10+ ratings: never an average of the selection, never a blended worldwide figure;
  - the "a selection of 4- and 5-star reviews" note and the all-reviews link always show with the section (US FTC rule, 16 CFR 465);
  - translations are labelled, with the original alongside.

  **Curation rules** (the designer's, 12 Oct 2026; the code can't check them):
  - **every 4-5★ review goes in.** One that is mainly a list of asks, bug reports or price complaints gets
    `"showText": false`: stars and the reviewer's name only, in a strip under the cards, on every language's page.
    Reviews that mention the retired subscription also get `showText: false`, since their text contradicts today's
    pricing. Everything else shows in full, including jsbvnmdmm's, which names a competitor;
  - text verbatim from App Store Connect (the build only collapses runs of spaces);
  - each `reviews/<slug>.json` `_comment` lists the `showText: false` reviews and why.
- **Privacy pages and App Privacy labels match the code (7-8 Oct).**
  - The Airline, FC, Vineyard and Fruition policies disclose TelemetryDeck (all default SDK fields), MetricKit
    crash/hang reports where the app has them (FC doesn't), Game Center, etc.
  - Vineyard's and Fruition's App Store labels also declare Diagnostics (Crash Data + Performance Data, App
    Functionality, not linked).
  - Never write "no analytics".

## 7. How to (the non-obvious bits)

- **`--images` re-exports EVERY page** from the apps' live folders, so it picks up screenshots other sessions have replaced. After it, `git restore` the image files of pages you aren't refreshing.
- **Build:** `/usr/bin/python3 _product-pages/build.py`. Add `--images` when art or screenshots change. System
  python is 3.9, so no 3.10+ syntax. **After editing `/assets/product.css`, always rebuild:** pages link
  `product.css?v=<content hash>`, and the hash only changes on a build.
- **Checks:** run `/usr/bin/python3 _product-pages/check.py` (every page, or a path filter as its argument) before committing; it covers the list below except phone widths, which still need a browser. The list:
  - `grep -c '<h1'` = 1 per page and `grep -c '—'` = 0;
  - every `<img>` has `alt`;
  - parse each `application/ld+json` with `json.loads`;
  - title ≤60 and description ≤160 (build.py warns);
  - every sibling lists every hreflang;
  - internal links and image paths exist;
  - at **375 px and 320 px**, `document.documentElement.scrollWidth <= innerWidth`. The browser pane's "mobile"
    preset renders **408 px**, so use an exact `resize_window` 375×812 or an off-screen iframe, and cache-bust the
    CSS in the preview.
- **Translate a page** (also see README "Translate a page"):
  1. Add `games/<slug>.<lang>.json` with the same slug and `"lang"`, plus `"locale"` (e.g. `pt-PT`) when the
     regional variant differs from build.py's default.
  2. A new language needs `UI`, and if the app has reviews also `REVIEW_UI` and `RATING_STOREFRONT` entries, in
     `build.py`, plus Apple's localized badge in `/assets/badges/`. Downloads need the designer's OK.
  3. If the app has reviews, add `translations.<locale or lang>` to every review in `reviews/<slug>.json`. Otherwise
     the new page silently shows no reviews.

  On 8 Oct this was done, with the user's OK, as a Workflow: one translator plus one native-reviewer agent per page,
  each writing only its own JSON, then a single build. The script wasn't saved; recreate it, or use two subagents.
  Workflows need the user's opt-in.
- **Refresh reviews:**
  1. `cd ~/Architect\ Universe/~PostmarkOps/ASCTools && python3 asc.py GET "/v1/apps/<id>/customerReviews?sort=-createdDate" --all`
     (no `limit=` in the path: `--all` adds its own, and a second one is HTTP 400). It prints a JSON list of reviews.
  2. Ratings: `https://itunes.apple.com/lookup?id=<id>&country=<cc>` for at least every storefront a page shows
     (US DE FR IT ES BR PT NL). A full 175-territory sweep is optional: ASC `/v1/territories` lists ISO3, while
     lookup wants ISO2, so map them.
  3. Add every new 4-5★ review to `reviews/<slug>.json` (`country` as ISO2), with `showText: false` where it's mainly
     asks. Update `ratings.asOf` and the `_comment` (date and the `showText: false` list), and flag reviews that talk
     about the price `priceSensitive`.
  4. Translate the new full-text ones (translator + verifier per language), then rebuild.
- **Search Console:**
  - The "Inspect any URL" box is flaky: click it by coordinates (twice if a popup is open), zoom to confirm the
    text, then press Return.
  - Click "REQUEST INDEXING" by **coordinates**: `find` refs can point at stale hidden copies.
  - Direct `/inspect?id=` URLs return 404.
- **App Store Connect writes** (privacy labels, metadata) were done in Chrome at the designer's request. ASC API
  calls through ASCTools are read-only here. Never print the `.p8`.
- **Visitor analytics:** Cloudflare Web Analytics, cookie-free. Set `CF_BEACON_TOKEN` in build.py (the token is public) and rebuild: every generated page gets the beacon. It counts from that day on (no history: GitHub Pages keeps no logs). The homepage and hand-written pages (foundry, fruition/support, jamaica, sandals, travel) belong to the "Postmark Digital website assets" session: send it the same snippet. Dashboard: dash.cloudflare.com ▸ Analytics & Logs ▸ Web Analytics. Before it, Search Console (Google clicks) and ASC Campaigns (`pmd-web-*` App Store taps) were the only traffic data.
- **Keep other docs in step** when state changes: project memory `seo-product-pages.md`, and PostmarkOps
  `PORTFOLIO.md`'s product-pages lines (commit only; never push PostmarkOps, see §8).

## 8. Open items owned by other sessions (FYI)

- **Airline de-DE listing** (sent to "AA 1.13.1 and 1.14" for 1.13.1): "25-Fache" → 100×, and "20 Millionen Dollar"
  (the game shows €). Also sent as FYIs: the promo says "every US route"; an untranslated "36 of 37 types" in the
  German route planner.
- **Fruition app:** coach tone and reminder-window labels are hard-coded English in every locale (`CoachTone.swift`).
- **PostmarkOps:** `PORTFOLIO.md` has a local, **unpushed** commit (`5ee94eb`, the product-pages lines) sitting on two
  other sessions' unpushed commits. Whoever owns those pushes them together. It predates the translations and reviews.
