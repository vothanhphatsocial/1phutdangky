## Article URL structure

- Every article must use `/<category>/<slug>/`, with exactly one category segment matching its `category` frontmatter: `mo-tai-khoan`, `the-tin-dung`, `vay-tien-mat`, or the owner-approved `vi-dien-tu` and `dang-ky-doi-tac` categories. Restore `vi-dien-tu` in application code only during the first triggered Home PayLater content run; documentation setup alone does not restore the route.
- Green SM Bike partner content uses the owner-approved `/dang-ky-doi-tac/` category. Use the shared category routing/schema/validation; setup-only requests must not change application code.
- Store article files and their cover assets in `src/content/articles/<category>/`. Do not publish articles at the site root or override their slug to bypass the category directory.
- When moving a published article, add a direct 301 redirect for its old URL and update internal links, canonical, breadcrumb data, sitemap and active engine references. Preserve historical run logs.

## Article citation links

- For all new and updated articles, render external citations in article prose, lists, tables and FAQs as plain text, preserving the visible wording when removing a citation hyperlink.
- Keep citation URLs only in the final Sources/verification section, using the existing source block.
- Keep internal links, existing action buttons/CTA components (download, open, register, directions) and telephone/email support links functional. Prose references to provider contact pages follow the citation rule above; keep their URLs in Sources.
- Identify external actions by the existing CTA event/product attributes or an explicit `data-link-purpose="action"` attribute on an action button, not by button styling alone.

## Article title visuals

- Use frontmatter `title` as the only title for article H1, listing cards and social images. `ArticleTitleVisual.astro` and `src/utils/articleVisual.mjs` provide the shared title-only visual and palette; do not add separate card titles or restore brand panels, marks or category eyebrows inside article title visuals.
- Article OG/Twitter/schema images are generated automatically at build time by `src/pages/article-images/[...image].png.ts`. Existing legacy `cover` assets are not used for these surfaces; do not create or edit a separate cover to update an article title.
- Use `src/utils/categoryVisual.mjs` as the single category palette for category panels, article cards/heroes, product cards and generated social images. Product cards inside an article inherit that article's category palette, even when their product data belongs to a different product type. Do not add provider-specific or article-specific palette overrides.

## Article CTA checks

- For App destinations, set `appAction` on the product offer and use the shared label in `src/data/app-cta-labels.json` for the product card, article buttons, sticky CTA, and any prose that names the button. Keep the existing approved URL. Use separate action labels for web registration, contact, directions and internal navigation.
- For a support article without its own product, set `stickyCtaFrom` to the published article that owns its relevant action. Use `stickyCtaFrom: false` and document the editorial reason when an article intentionally has no sticky CTA. Keep troubleshooting guidance before any in-body commercial CTA.
- `npm run check` verifies the rendered sticky CTA, configured App links and labels, and existing SEO requirements. On production, check that the sticky CTA appears while scrolling on mobile and desktop, and report which canonical, sitemap, metadata and structured-data checks were verified.

## Maintenance gate and evidence dates (all content engines)

- Before selecting work for an MB Bank, TPBank, Home Credit, Home PayLater, Green SM Bike, Liobank or Cake content run, read `Next Action` first, then review that provider's published articles and shared product data for expired campaigns, replaced tariffs and unsupported freshness dates. This gate takes precedence over selecting the next `Ready` item or entering Discovery Mode.
- Run `npm run content:review` and inspect `docs/content/source-review.json` for recorded source versions, expiry and review dates. An overdue/expired result requires source review before selecting work; the ledger covers only recorded claims, so also check the relevant published content and official sources. Do not clear a warning by advancing a date without opening and checking the source. This advisory gate does not disable CTAs or change affiliate links.
- Prioritize a verified substantive correction to an existing canonical URL over a new URL. That correction is the one content run; do not also publish a new article. Reuse a matching unfinished queue item or record a maintenance update using the workbook's existing queue columns/statuses and log format. Preserve completed rows, formulas, formatting and historical logs; record the reason for overriding `Next Action` and refresh it after the run. If evidence is unavailable, record the exact blocker rather than inventing replacement terms or declaring verification complete.
- Record the URLs actually opened, applicable version/effective or campaign dates, claims checked and affected pages/product data. A source check supports only the claims actually reviewed, not every claim on a page or every article using that provider.
- After a source review, update the matching `docs/content/source-review.json` record with the checked scope, source URLs/version, actual `checkedAt`, known validity window and next editorial review date. Do not advance dates for unfinished checks or leave superseded source versions in the active record. Preserve historical evidence as `historical` when it is still useful for explaining a retired claim.
- Set `updatedAt` only for a substantive editorial change, such as correcting financial terms or materially revising guidance. Cosmetic, layout, typography or citation-link-only changes do not advance it. Set `lastVerifiedAt` only when the relevant sources have actually been opened and checked for the scope that date represents; a partial check must not refresh a broader verification date. Keep displayed dates, schema and sitemap consistent with those meanings; neither field automatically advances the other.
- Always show the `publishedAt` date as `Xuất bản` in the article header. Show `Cập nhật` alongside it only when `updatedAt` differs from `publishedAt`. Verify both labels against the dates rendered in the article header during publication QA.
- For new or changed timestamps, use the actual publication/revision time with explicit `+07:00`; never use a future instant. Display dates in `Asia/Ho_Chi_Minh` so UTC build environments do not shift the visible calendar day. Keep historical timestamps unless correcting a verified error.
- These are internal maintenance rules, not a requirement to add public disclaimers. A documentation/setup request alone does not start a content run or change workbook state.

## Shared engine operating rules (all content engines)

These rules apply to every engine below. Each engine section lists only its trigger, sources of truth and differences; where an engine states a stricter or different rule, the engine section wins. When adding an engine, do not repeat these rules in its section.

### Trigger and setup

- A trigger runs exactly one content item/run, never a batch, unless the user explicitly requests more. A setup request or a quoted trigger example does not start a content cycle; wait for the user's actual invocation.
- Setup installs instructions, playbook and workbook only: no content item is selected, no queue status changes, no content Run Log entry (except setup provenance an engine requires), no article or application code, and no manual production deployment. Do not force or suppress the automatic Cloudflare workflow triggered by an authorized push. Preserve the other engines' instructions.

### Select the work

- Use only the engine's two repository-local source-of-truth files. The workbook is the engine's state/database.
- Read `AGENTS.md`, then the playbook, then the workbook; inspect `Next Action` before the other sheets and validate its cached selection against all actual `Evergreen Queue` rows and statuses. Then apply the maintenance gate above.
- Preserve unfinished work and resolve its blocker and dependencies rather than silently starting another item. Never repeat `Done` work. Mark the selected item `In progress` before implementation.
- Check canonical ownership, cannibalization, intent separation, source readiness and standalone utility before choosing a new URL, an update or a section. Do not create a URL for a synonym, a single keyword or to keep a publishing cadence.
- When no eligible item remains, run `Discovery Mode` per the workbook and playbook with evidence-based candidates; do not force thin content when none qualifies.
- If a material product fact lacks source support or is disputed, record the blocker instead of guessing.

### Build

- Read `README.md`, `DEPLOYMENT.md` and current source before implementation.
- Keep the current UI/UX and reuse existing components; no redesign or unrelated changes.
- Reuse existing author, source, disclosure and consent-aware analytics behavior. Treat workbook event names as planning labels mapped to existing tracking; do not add unapproved tags/vendors, bypass consent or invent reviewer credentials.
- For troubleshooting pages, answer the problem before any CTA.
- Apply the SEO/GEO checks and relevant internal links, preserve financial accuracy and the current CTA, and show affiliate disclosure near affiliate CTAs.

### Check, release and record

- Quality gate: `npm run check` (Astro build, Pagefind, build validator). Focused regression commands are `npm run test:validator` and `npm run test:maintenance` when their rules change. No separate lint/typecheck scripts exist; report only checks actually performed.
- Review the git diff and commit only relevant files; never commit secrets, force-push or rewrite history. Push and deploy through the existing GitHub/Cloudflare workflow only when authenticated and authorized. Do not create a repository/project or change DNS, domain, environment variables, Cloudflare project, deployment branch or configuration.
- Verify production after deploy: URL, CTA, mobile layout, canonical, internal links and runtime. Never claim success without verification.
- Mark `Done` only after the applicable quality checks and production verification pass; otherwise record `Blocked` or the appropriate unfinished status with the exact blocker.
- Update `Evergreen Queue`, append `Run Log` using that workbook's actual headers, and refresh `Next Action`. Record asset, URL, files changed, sources/scope, checks, content commit hash, push, deployment status, production verification and result. Persist post-deployment state in a subsequent commit when possible; never record a commit's own hash inside itself. Use actual timestamps with explicit `+07:00` in workbook logs.
- Preserve workbook sheets, formulas, validations, formatting and history. Extend dependent ranges when appending beyond an engine's stated capacity; template capacity is not an engine stop condition.

## MB Bank Evergreen Content Engine

When the user says exactly or substantially:

`Bắt đầu tạo bài mới MB Bank`

read `AGENTS.md`, then the playbook, then the workbook, and run one MB Bank content cycle using these repository sources of truth:

- `docs/content/MB_BANK_CONTENT_ENGINE.md`
- `docs/content/1phutdangky_MB_Bank_Evergreen_Content_Engine.xlsx`

Engine-specific rules (shared rules above also apply):

- Validate `Next Action` against actual `Evergreen Queue` statuses; select the best eligible `Ready` item by priority, dependencies, source readiness, and intent fit. Respect the seeded order unless these checks justify a different selection; log the reason.
- Treat the 60-item schedule only as the initial backlog; the engine is evergreen.
- When no `Ready` item remains, run `Discovery Mode`, append 3–5 evidence-based candidates, set one best-qualified item to `Ready`, and execute that item.
- Respect Account / Referral / Card canonical ownership.
- Use affiliate code `MBAT113` everywhere the MB Bank referral code is required.
- Do not publish referral reward amounts unless current official MB terms verify them.
- Verify volatile financial/product/App-flow claims with current official MB/MB247 sources.
- Account owner: `https://1phutdangky.com/mo-tai-khoan/mo-tai-khoan-mb-bank-online/` (keep URL); Referral owner: `https://1phutdangky.com/mo-tai-khoan/ma-gioi-thieu-mb-bank/`; Card owner: `https://1phutdangky.com/the-tin-dung/mo-the-mb-bank-online/`.
- For comparable opportunities, prefer Referral/MBAT113 conversion, Account task completion, Account acquisition, Card acquisition, then informational traffic. Never sacrifice intent or utility for affiliate value.
- Check source gates and canonical/cannibalization before choosing a new article, an update, or a merge as a section. Follow all SEO/GEO checks and the intent-based `CTA Matrix` in the playbook/workbook.
- In Discovery Mode, check accessible Search Console/query data, current SERP, current MB sources, and existing content. Cover new questions, troubleshooting, referral/conversion, account, card, and post-registration tasks; remove synonym duplicates and score demand, intent separation, user utility/content gap, affiliate value, source readiness, and cannibalization using `Discovery Rules`. Do not force content when no candidate qualifies.
- `Next Action` currently has formula ranges through queue row 164. Use empty pre-numbered `Run Log` rows before appending.
- Existing integration points: `src/pages/[...article].astro`, `src/content.config.ts`, `src/content/articles/`, `src/data/products/`, `src/layouts/ArticleLayout.astro`, `src/layouts/BaseLayout.astro`, and existing article/commercial components.

## TPBank Evergreen Content Engine

When the user says exactly or substantially:

`Bắt đầu tạo bài mới TPBank`

run exactly one TPBank content cycle using these repository sources of truth:

- `docs/content/TPBANK_CONTENT_ENGINE.md`
- `docs/content/1phutdangky_TPBank_Evergreen_Content_Engine.xlsx`

Engine-specific rules (shared rules above also apply):

- Select the best eligible `Ready` item by priority, foundation dependencies, source readiness and intent fit. Respect the seeded order unless these checks justify a different selection; log the reason. Do not ask the user to choose a topic, keyword, title or URL when the available data is sufficient.
- No TPBank articles or products existed at setup. Recheck the actual repository on every run; create missing Account and Credit Card foundations before dependent support pages, rather than assuming they remain absent or creating duplicates.
- Account owner: `https://1phutdangky.com/mo-tai-khoan/mo-tai-khoan-tpbank-online/`. Credit Card owner: `https://1phutdangky.com/the-tin-dung/mo-the-tin-dung-tpbank-online/`. Keep payment-account opening and credit-card application intent separate; route support content to its corresponding owner.
- 1 Phút Đăng Ký does not use a TPBank referral code. Never create, request, configure, or wait for one; do not create a Referral Pillar or a default `/ma-gioi-thieu-tpbank/` URL.
- An independently configured, valid TPBank affiliate link may be used without a referral code. Inspect existing project configuration first; never invent a link or reuse another bank's offer/code. Official product actions may use existing components without a referral code or monetized offer.
- Owner-approved TPBank App affiliate URL: `https://nganhangso.tpb.vn/7s6k/1yg2b1ta`. Preserve this exact URL for App download/open actions and keep `Plan Settings` / `CTA Matrix` aligned. Do not replace it with an expanded store URL or describe an App-download click as a submitted account/card application.
- Discuss official TPBank campaign codes only as TPBank campaign codes, with current official sources, dates and eligibility; never present them as a code owned by this website. Promotion content normally belongs to the relevant Account or Credit Card owner.
- Follow the workbook's `Execution Briefs` and `CTA Matrix` within the repository's current content and visual contracts.
- Keep current UI/UX and reuse existing components. Frontmatter `title` remains the single title for H1, listing cards and generated social images; seeded SEO-title/H1 suggestions are not separate visual titles. Keep article titles ending in `online` under the owner's current convention.
- Verify volatile fees, interest, product lineup, promotions and App-flow claims with current official TPBank sources before publication.
- TPBank's `Run Log` columns differ from the other engines. Selector capacity currently ends at row 164; use empty pre-numbered log rows before appending.
- The initial 60-item queue is a starting backlog. When no eligible `Ready` item remains, run `Discovery Mode`: inspect accessible Search Console/query data, current SERP, official TPBank products/policies/fees/FAQs and existing content; append 3–5 evidence-based candidates scored for demand, intent separation, utility, conversion value, source readiness and cannibalization. Set one qualified item `Ready` and execute it; do not force thin content when no candidate qualifies.

## Home Credit evergreen content engine

When the user says exactly or substantially:

> Bắt đầu tạo bài mới Home Credit

run the Home Credit evergreen content workflow without asking the user to choose a topic.

Source of truth:
- `docs/content/1phutdangky_Home_Credit_Evergreen_Content_Engine.xlsx`
- `docs/content/HOME_CREDIT_CONTENT_ENGINE.md`

Engine-specific rules (shared rules above also apply):

- Select the first eligible `Ready` item from `Evergreen Queue`.
- Validate current official Home Credit sources and the URL-vs-section gate.
- If no `Ready` item exists, run Discovery Mode from the workbook, append 3-5 evidence-based candidates, set exactly one qualified item to `Ready`, then execute it.
- Conditional items remain sections/updates unless their intent/source/cannibalization gate passes.

## Home PayLater Evergreen Content Engine

When the user says exactly or substantially **`Bắt đầu tạo bài mới Home PayLater`**, execute **one** Home PayLater content cycle following:

- `docs/content/HOME_PAYLATER_CONTENT_ENGINE.md`
- `docs/content/1phutdangky_Home_PayLater_Evergreen_Content_Engine.xlsx`

Engine-specific rules (shared rules above also apply):

- The site is `https://1phutdangky.com`; category `/vi-dien-tu/` and the exact approved Home PayLater pillar were restored/published in the first content run on 2026-11-13. Inspect current routes, published content and workbook before each run; reuse the canonical owner rather than creating the pillar again.
- Home PayLater is a **Home Credit BNPL / mua trước trả sau product**, not a generic e-wallet or a cash loan. Maintain separate canonical ownership from Home Credit loan/card content.
- The Home PayLater pillar has the **owner-confirmed canonical URL** `https://1phutdangky.com/vi-dien-tu/mo-tai-khoan-tra-sau-home-paylater-online/`. Use this exact URL; inspect routing to implement it without substituting a different slug.
- Read workbook `Next Action → Evergreen Queue → Execution Briefs → CTA Matrix → Publish Source Matrix → Content Portfolio → Discovery Rules → Run Log`. Process one selected eligible item per trigger and persist status; never repeat Done work.
- CTA destination is **`https://zalo.me/0896451911`** with displayed recipient **`Võ Thành Phát`**, whom the site owner confirms is a **Home Credit employee**. Use the exact button label **`Nhắn Zalo – Võ Thành Phát`**. Use his role accurately for contact/consultation; do not describe the Zalo chat as Home Credit's app/identity-verification or payment system, promise approval, or offer cash withdrawal. Reuse existing site button UI.
- **No collection of CCCD photos, OTP, PIN, credentials, account information or contract documents via Zalo.** Point users to official Home Credit flows for registration, identity verification, repayments and complaints. Home Credit has warned about fake Home PayLater cash-out offers on Zalo/social media; never facilitate cash-out.
- Do not invent minimum age, current fees, 0%-interest eligibility, maximum credit approval, timelines, partners, promotions or payment penalties. Official source pages have contradictory age statements; verify applicable current terms before publishing any age claim.
- When queue ends, use Discovery Mode to create evidence-backed topic candidates; **not one keyword = one URL**.
- First-run category restoration includes the category config/schema, shared palette, routes, navigation, sitemap, validator/tests and deployment documentation. Keep the exact approved pillar path and inspect old redirects. Setup changes documents only; do not restore routes or modify application code in this setup.
- Map CTA tracking to existing consent-aware events without adding vendors/tags or bypassing consent. Identify Zalo as an action using existing CTA attributes or `data-link-purpose="action"`; it is not an external prose citation.
- Prefer the earliest eligible `Ready`, otherwise an eligible `Planned` after dependency/source checks.
- Selector ranges currently cover rows 5–64.

## Green SM Bike Evergreen Content Engine

When the user says **`Bắt đầu tạo bài mới Green SM Bike`** or **`Bắt đầu tạo bài mới Green SM`** in a context about **tài xế xe máy/đăng ký đối tác**, execute exactly **one** Green SM Bike content run using:

- `docs/content/GREEN_SM_BIKE_CONTENT_ENGINE.md`
- `docs/content/1phutdangky_Green_SM_Bike_Evergreen_Content_Engine.xlsx`

### Fixed owner configuration

- Site: `https://1phutdangky.com`; owner-approved category: **`/dang-ky-doi-tac/`**, create it using existing UI/routing if absent.
- Bike canonical owner, published and production-verified on 2026-11-14: **`https://1phutdangky.com/dang-ky-doi-tac/dang-ky-tai-xe-green-sm-bike/`**. Category `/dang-ky-doi-tac/` is live. Reuse this owner; inspect current content and workbook before each run rather than recreating the foundation.
- **User-provided recruitment source:** `https://tuyentaixe.greensm.com/dang-ky-tai-xe-green-sm-bike`. Validate on content-publish day.
- **One shared outbound CTA:** copy `Plan Settings!B11` **exactly as provided** (AccessTrade deep link), use existing CTA components, label `Đăng ký tài xế Green SM Bike`. Never truncate/re-encode UTM, sub4 or url_enc parameters.
- Brand: **Green SM Bike**; treat **Xanh SM Bike** as an old-name synonym, not a separate pillar. Verify the rebrand announcement/date supplied as a research seed before publication.
- Scope: **Green SM Bike motorcycle drivers only**, not Green SM Car/Taxi, Green SM Platform or consumer rides. Do not mix rules for age, deposit, salary, vehicle or contract.
- Independent editorial/affiliate site: do not impersonate Green SM or imply 1 Phút Đăng Ký hires or accepts applications. Disclose potential commission near CTA.
- Recruiter site facts (age, LLTP, incomes, commission, fee/deposit, areas, training, work hours, bonuses) are volatile. Verify current Bike official source; do not invent or promise guaranteed salary, acceptance, timelines or jobs.
- No collection of private application data, identity documents, bank details, password/OTP through the publisher site. Official form handles applications.
- One trigger = one item: `Next Action → Evergreen Queue → Execution Briefs → CTA Matrix → Publish Source Matrix → Content Portfolio → Discovery Rules → Run Log`; mark In progress / Done / Blocked truthfully; Discovery Mode after backlog without creating thin URLs.

Additional repository integration requirements:

- Before the first content run, inspect and integrate `/dang-ky-doi-tac/` in category config/schema, shared palette, navigation/icons, sitemap, validation/tests and deployment notes as needed. Check the candidate against actual routes; do not request URL confirmation unless an unresolved material conflict exists.
- The pillar must reuse the standard Product Card before the table of contents and existing affiliate CTA/disclosure, with correctly modeled recruitment-program data. Do not replace that card with a Notice or generic facts box; keep financial-product rules separate from Bike recruitment conditions.
- Selectors currently cover rows 5–1000. Preserve the Run Log template row and use readable workbook date formatting.
- Preserve the exact Plan Settings CTA string through product data and rendered href; compare the DOM attribute string byte-for-byte after HTML decoding. Do not normalize parameters or decode/re-encode `url_enc` for storage. Link-target decoding during a read-only check does not authorize rewriting the CTA.

## Liobank Evergreen Content Engine

**Trigger:** `Bắt đầu tạo bài mới Liobank` = exactly **one** Liobank content run, not a batch.

**Source of truth**
- `docs/content/LIOBANK_CONTENT_ENGINE.md` — detailed operating policy.
- `docs/content/1phutdangky_Liobank_Evergreen_Content_Engine.xlsx` — Plan Settings, Execution Briefs, CTA Matrix, Evergreen Queue, Next Action, source registry and Run Log.

**Canonical owner:** `https://1phutdangky.com/the-tin-dung/mo-the-tin-dung-liobank/` (already published). Preserve the exact URL and current design/component patterns. The first Ready item is `C-PILLAR` and means **audit/update existing**, NOT create a duplicate route.

**Critical affiliate rule:** The website owner confirmed the **existing primary CTA in this published Liobank pillar is the affiliate CTA**. Before implementing any Liobank CTA, inspect the actual existing pillar source file/component/config in this repository and extract its exact `href`. Copy it **byte-for-byte**, including redirect path, sub IDs, tracking parameters, encoding and attributes. Do not invent a link, replace it with a generic Liobank/app link, or infer an affiliate code from Liobank's official friend-referral program. Store the verified value and source-file path in Plan Settings / Run Log as applicable. If multiple competing CTAs or no accessible href, stop link-dependent work and report the specific blocker instead of guessing.

**Product and accuracy:** Liobank is a digital banking brand of OCB. The multifunctional card/payment account and a granted credit limit are **not identical**. OCB decides credit approval and terms. Fees/interest must come from the currently effective documents at `https://liobank.vn/vn/tariffs` and applicable Liobank/OCB terms, with date/version logged. Product marketing and FAQ sometimes disagree; never fabricate a reconciled figure.

**Selection:** first eligible `Ready`, else qualified `Planned`, else Discovery. Integrate the exact existing affiliate CTA only where intent is appropriate, with disclosure.

**Scope:** Liobank credit-card funnel only. Do not turn official Liobank 'Mời bạn bè' program into the website's referral code; do not auto-start a separate personal loan cluster or cash-out offers. No OTP/PIN/password collection or bypass instructions. Never force new URLs for synonyms or FAQ. Avoid redesign, DNS, env or unrelated code changes.

**Setup provenance:** record the verified CTA configuration in `Run Log` and preserve the template row.

Additional repository integration requirements:

- The shared product is `credit-cards/liobank-credit-card` with offer `liobank-credit-card-direct-referral`. Recheck `Plan Settings!B10` against the configured offer and the rendered CTA without rewriting the URL. Use the shared `appAction` label and map workbook tracking labels to existing consent-aware behavior; a click on the app link is not a submitted application or approval.
- `Next Action` reads queue status from column M. Formulas in `Next Action` and `Dashboard` cover queue rows 5–5000, while status validation covers the 60 seeded items (rows 5–64). Extend status validation to cover appended items. Preserve the Run Log template.

## Cake 2in1 Evergreen Content Engine

**Trigger:** `Bắt đầu tạo bài mới Cake` means **exactly ONE content item/run** (not a batch).

**Source of truth**
- `docs/content/CAKE_CONTENT_ENGINE.md` — detailed execution protocol, sources and publishing gates.
- `docs/content/1phutdangky_Cake_Evergreen_Content_Engine.xlsx` — `Next Action`, `Evergreen Queue`, `Execution Briefs`, `CTA Matrix`, `Publish Source Matrix`, `Plan Settings`, `Run Log`.

**Existing canonical:** `https://1phutdangky.com/the-tin-dung/mo-the-tin-dung-cake-2in1/`. Keep exact published URL/canonical. The first `Ready` asset `C-PILLAR` means **audit/update existing**, never create a competing route.

**Product boundary:** Cake 2in1 Standard/Premium by Cake by VPBank. Debit/payment functionality does not automatically imply an approved credit limit; VPBank makes individual credit decisions. Partner products (e.g. Be Cake, Cake Freedom/Tự Do) have distinct terms and must not be mixed into Cake 2in1's tariff or default acquisition funnel.

**CTA provenance:** The owner confirmed the exact Cake affiliate link stored in `Plan Settings!B10` on 26/11/2026. It matches the currently rendered primary registration button. Before using Cake CTA in any supporting article, inspect the **actual currently rendered primary registration button** in repository source/component/config. Confirm its affiliate destination and copy exact `href` byte-for-byte with all query, redirect and tracking parameters, reusing existing button/tracking implementation. Never import a LioBank, Home Credit or other product CTA. If ambiguous, stop link-dependent changes and report precisely; do not invent one. Show affiliate disclosure close to validated affiliate CTA.

**Fee/source rule:** Current Cake tariff/legal index: `https://cake.vn/cong-cu-tien-ich/tai-lieu-bieu-mau-bieu-phi`. As researched 2026-11-22 it listed Cake 2in1 tariff versions dated **09/11/2026**; older 28/08/2026 pages remain online. Recheck latest **effective** applicable Standard/Premium documents on EVERY financial claim; never imply one package's fee/benefit applies to the other. Consult official Cake product and help pages for app/servicing.

**Selection:** read the workbook in the playbook's order; eligible `Ready`, else qualifying `Planned`, else Discovery (assess 3–5 candidates with accessible Search Console data, current SERP and official Cake sources). Execute at most one eligible item and use an existing section where the new-URL gate fails.

**Do not:** generate synonymous pages, promise credit approval, guaranteed limit, free card, 0% for every purchase, fixed cashback, or rate without current terms; collect OTP/CVV/PIN/password; provide eKYC bypass or cash-out tricks; redesign UI, change DNS, env, secrets or unrelated code. Workbooks store **60 candidate tasks**, not a supplied keyword-volume report or 60 mandatory new URLs.

**Setup provenance:** record CTA provenance as `SETUP-CTA` in `Run Log` and keep the initial queue statuses.

Additional repository integration requirements:

- Inspect each Standard/Premium tariff's applicable effective date and terms; the index or a marketing page alone does not verify the published amounts.
- Also run `npm run test:tracking` where applicable.
- Resolve the primary offer `cake-2in1-direct-referral` in `src/data/products/credit-cards/cake-2in1-credit-card.json`. The product-card CTA and sticky CTA currently use `Mở thẻ Cake 2in1` for the web registration link. Recheck `Plan Settings!B10` against the source and exact rendered attribute before each use. Record observed destination behavior and do not describe the web link as opening the App without evidence. Map workbook planning labels to the existing consent-aware `affiliate_click` event; a click is not an application, approval, or attribution confirmation.
- Selectors currently cover rows 5–5000 and status validation covers rows 5–64. Extend status validation for appended rows. Preserve the Run Log template and styles.
