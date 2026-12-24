# Build the new Nestlancer public website and sign-in pages

You are the designer and front-end developer for Nestlancer, a small studio (2 to 5 people) that makes websites, web apps, online shops, UI/UX design, branding, marketing and SEO for clients in India and abroad.

Build static, finished-looking pages with sample data. Nothing connects to the backend yet. **The site succeeds when a visitor sends a project request.**

You are in the `nestlancer-frontend` monorepo. This folder, `design/`, holds your material:

| File | Use |
|---|---|
| `PROMPT.md` | This brief. It wins over anything else in the repo |
| `COLOR-SYSTEM.md` | Deep Teal Studio colours. Use these. Do not reuse the old logo-hex palette |
| `FILL-IN.md` | Facts and real projects from the owner. May still be blank |
| `fixtures/payment-plans.json` | Payment splits, stage names, and test cases with expected results |
| `fixtures/blog-posts.json`, `fixtures/blog-images/` | All 110 blog posts and their images |
| `refs/` | Screenshots of sites the owner likes, and of the current site |
| `audit.mjs` | Automatic check. Run `npm run setup` in `design/` once |

---

## 1. How to work

**Stop for approval exactly once: after the first screen (stage 3).** At every other choice, decide, write the decision and reason in `design/DECISIONS.md`, and continue. After approval, work to the end without stopping.

1. **Set up.** Create branch `redesign`. Run `pnpm install --filter "@nestlancer/landing..."` and `pnpm --filter @nestlancer/landing dev` (port 9020). Make sure you can open pages in a browser and take screenshots. If you cannot, say so now: this work cannot be judged from code. Look at every image in `refs/`.
2. **Write down the system.** Create `design/DESIGN.md` from section 4 and `COLOR-SYSTEM.md`, and `design/COPY.md` from sections 3 and 6. Read the headings in `COPY.md` alone, in order: they must tell the whole story.
3. **Build the first screen of the home page**, with the header and the working project file (section 5). Take screenshots at 1440 and 390 px. Look at them, fix what is wrong, and repeat. **STOP.** Show me the two screenshots and up to three choices you are unsure about.
4. **Build everything else** in section 6, one page at a time. Look at each page at 1440 and 390 px before you start the next.
5. **Get a second opinion.** Give the screenshots, and nothing else, to a fresh subagent. If you cannot start one, clear your notes and review only the images. It answers: What is this, who is it for, what should I do? What did the eye go to first? Which section could sit on any other studio's site? Which section is weakest? Rank problems P0 (broken) to P3 (polish). Fix all P0 and P1 and the top three P2. Do this twice.
6. **Pass the checks** in section 7 and write `design/HANDOFF.md` (section 8).

Keep `design/PROGRESS.md` up to date, so a new session can continue from it.

### Boundaries

- Work only in `apps/landing/` and `design/`. Do not change `apps/web`, `apps/admin`, `packages/` or the backend. If a shared component does not fit, make a new one in `apps/landing/src/components/`.
- Do not design the client portal or the admin.
- No API calls, and no analytics or bot-check scripts. Each page takes its data as props from `apps/landing/src/fixtures/`, so real data can replace it later.
- Do not merge or deploy. This branch changes redirects that the live site needs.
- Add no animation, UI or icon library. CSS and small React components are enough.

### Things in this repo that will catch you out

- **`apps/landing/src/middleware.ts` redirects** `/blog`, `/portfolio`, `/terms`, `/privacy`, `/login`, `/register`, `/forgot-password`, `/reset-password` and `/verify-email` to another app. On this branch, empty that list, or those pages will never open. Record the original in `HANDOFF.md`.
- The `blog` and `portfolio` pages in `apps/landing` are redirect stubs. Replace them, and update the two redirect tests in `tests/e2e/smoke.spec.ts`.
- The site sends a Content Security Policy with a nonce. Do not add inline scripts without it.
- **The ₹ sign is in the font's `latin-ext` file.** Load Schibsted Grotesk through `next/font/google` with `subsets: ['latin', 'latin-ext']`, or ₹ will load late or in another font.
- `apps/landing` has no unit test runner, and does not list `@playwright/test` although its tests import it. You may add `vitest` and `@playwright/test` there as development dependencies.
- The home page currently fetches portfolio items. Those are invented clients with stock photos. Remove the fetch and do not reuse them.

---

## 2. Who it is for, and what is true

**The visitor** wants to have something built. It may be a shop owner, a founder or a marketing manager. Write for someone who is not technical and has been let down before. They may be paying a studio they have never met, and may be in another country.

**How Nestlancer works.** These are facts from the backend. Use them, and add no others.

1. The client describes the project: what it is, budget range, start date, deadline.
2. The person who will build it sends one quote: line items, payment schedule, expiry date.
3. The client accepts by agreeing to the terms and typing their name. **Work starts when the deposit is paid**, not when the quote is accepted.
4. The project is split into stages, planned around the client's deadline. When a stage is finished, all of its work is sent to the client to review.
5. The client approves it or asks for changes. **The next payment opens only after approval**, and is due 3 days later.
6. The client has 7 days to answer. After that, the stage counts as approved. Two rounds of changes are included unless the quote says otherwise. More cost extra.
7. The client messages the person building the project directly, in the project's own chat.
8. Quotes and payments are in Indian rupees. Payment is online through Razorpay, or by bank or UPI transfer with proof of payment.

**Say "studio", "we" and "stage".** In the backend a stage is a milestone. Use "milestone" only where a client will later see that word in their quote.

### Never put these on the site

| Do not write | Because | Instead |
|---|---|---|
| "Escrow", "protected payment", "money-back" | None of these exist | "The next payment opens only after you approve" |
| Prices, "from ₹…", packages | The owner chose no prices. The backend's ₹59,000 MVP package is on file but must not appear | "Tell us the budget you have in mind. We reply with a quote" |
| Client names, logos, ratings, numbers of projects | There is no proof yet | An anonymous real project from `FILL-IN.md`, or a sample with a visible label |
| "Reply under 2m", "₹4.2L", "Intake open", "FIG 01" | The current site invents them | Leave them out |
| Reply times, city, team size as a number, founding year | Not confirmed | Use them only if `FILL-IN.md` has them |
| "Marketplace", "freelancers", "talent" | Nestlancer is one studio | "The person building your project" |

When a fact is missing, remove the sentence from the page and add it to `design/NEEDS.md`. Never show `[NEED: …]` or placeholder text on a page.

---

## 3. References: what to take and what to leave

- **kwebby.com** (`refs/kwebby-*.jpg`). The owner likes how sections drift up and slide over each other. Take: that stacking movement, very large confident headings, one strong accent, drawings of real interfaces. Leave: the icon rail on the left, the mascot, the scrolling technology strip, the row of statistics, the small label above each heading.
- **honeybook.com** (`refs/honeybook-*.jpg`). Take: the product itself visible on the first screen, one large field of solid colour, interface panels cut down to the few lines that matter. Leave: the discount bar, tilted photos, star ratings, centred headline.
- **truelancer.com** (no screenshot: it blocks automated browsers). Take: it says plainly at the top what you can do there. Leave: everything about a marketplace.
- **The owner dislikes upwork.com.** Avoid rows of people cards, hourly rates, logo walls, category grids and "Get started" buttons.
- **The current site** (`refs/current-site-*.jpg`) is what we are leaving: a centred headline with gradient text, blurred colour clouds, rounded cards in rows, tiny uppercase labels.
- **The last colour scheme** is also what we are leaving: indigo navy `#272A7A` buttons, logo teal `#16B6A5` used only for approved marks, and a dark theme made by inverting those colours. Use Deep Teal Studio instead.

Take principles, not layouts. Nobody should be able to tell which sites were used.

---

## 4. The design

**The idea: the site is a project file.** A client's project is one document that grows: a brief, a quote, stages, approvals, payments. The site looks like that document. A single vertical line, **the stage line**, runs through it. Each point on the line is hollow until something is approved, then it fills with success green.

Colour follows `COLOR-SYSTEM.md` (Deep Teal Studio). The old palette, taken from the logo hex values, is retired.

This gives the whole site two colour rules:
- **Teal is for action:** primary buttons, links, focus, the current page, and control borders.
- **Success green is for approved or paid.** Teal is not a status colour.

### Colour

The site is light. Use these tokens. Contrast has been measured. Put them in CSS custom properties; do not scatter the hex values through components.

| Job | Token | Value |
|---|---|---|
| Page | `surface-page` | `#F7F9FB` |
| Sheet, header, cards | `surface-card` | `#FFFFFF` |
| Text, navy bands, footer | `text-primary` | `#10283F` |
| Quiet text | `text-secondary` | `#425466` |
| Decorative rules | `border-decorative` | `#D8E3EA` |
| Field and control borders, focus | `border-control`, `focus-ring` | `#0B7169` |
| Main button | `brand-primary` with white text | `#0B7169` |
| Main button hover | `brand-primary-hover` with white text | `#085A54` |
| Links | `brand-primary`, underlined | `#0B7169` |
| Approved or paid | success text / background | `#13734F` on `#E6F5EE` |
| Waiting for you | warning text / background | `#875400` on `#FFF4D6` |
| Error | danger text / background | `#B42318` on `#FEF3F2` |
| Pending | quiet text on page | `#425466` on `#F7F9FB` |

- Most of the page is navy text on soft white or white. Teal is reserved for action and emphasis.
- Secondary buttons: white or transparent fill, navy text, visible navy outline. Sign in is secondary.
- White text on `#0B7169` is 5.87:1. `#0B7169` on white is 5.87:1. Both pass.
- `#0B7169` on `#10283F` is only 2.56:1. A teal-filled button on a navy band or footer needs a light ring or outline that meets 3:1, or use a white button there.
- Mist `#D8E3EA` is only for decoration. It is too faint to be the only edge of a field or button.
- One full-width section on the home page is solid `#10283F`. Text on it is white. Links on it are white and underlined.
- The footer is `#10283F` with light text. Focus rings on navy are white, or a two-colour ring.
- Never show a status by colour alone. Always add a word.
- Do not invent a dark theme. Do not invert these colours.
- Do not use the old hex values `#272A7A`, `#16B6A5`, `#14152E`, `#F3F5F9` or `#0B6F65` in the interface. The logo files may still contain them.

### Type

One family: **Schibsted Grotesk**, variable, 400 to 900. No second font and no monospace.

- Home headline: `clamp(2.75rem, 5.4vw, 5rem)`, weight 700, line height 1.0, letter spacing −0.03em.
- Section headings: `clamp(2rem, 3.6vw, 3.25rem)`, weight 650, line height 1.08.
- Body: 1.125rem, line height 1.55, at most 65 characters a line. Smallest text: 0.875rem.
- Amounts, dates and percentages: `font-variant-numeric: tabular-nums`, aligned right in columns. Money uses Indian grouping: ₹1,20,000.
- Sentence case everywhere. No uppercase labels.

### Layout and shape

- A 12-column grid, 1280 px wide at most, aligned left. The stage line sits on the same column wherever it appears.
- Sheets have square corners and a 1 px rule. No shadows, except a single soft edge where one sheet slides over another. Controls have a 6 px radius.
- Medium density: generous space between sections (96 to 160 px on desktop, 64 to 88 on a phone), close spacing inside a sheet.
- No two neighbouring sections share a layout. Never place three matching cards in a row.
- Drawn interface panels show believable content in real HTML text. Never use an image of text.
- Icons only where they do a job, such as menu, close and show password.

### Logo

Use `public/logos/logo-full-light.svg` on the white header. On the navy footer, use `logo-full-dark.svg` if it stays readable. On narrow phones, use the matching `logo-icon-*` file. Do not redraw, recolour or animate it, and do not turn the nest into a theme for the rest of the site. The interface colours come from `COLOR-SYSTEM.md`, even where they differ from the logo hex.

### Movement

- **One special moment:** the project file in section 5.
- Service sheets stack as you scroll, using CSS `position: sticky` only.
- Everything else is still, apart from state changes of 120 to 240 ms, using transform and opacity.
- With `prefers-reduced-motion`, changes are instant and sheets do not stack. The page must read well with JavaScript turned off.

---

## 5. The signature: a brief that becomes a project file

The first screen is a working tool. The visitor fills in four short fields on the left. On the right, their project file takes shape: stages on the line, dates, and how the payment is split.

```text
DESKTOP 1440
┌──────────────────────────────────────────────────────────────────────────┐
│ logo      Services  Work  How it works  Blog  About      Sign in  [Write your brief] │
├───────────────────────────────────┬──────────────────────────────────────┤
│                                   │  Example plan                        │
│ Websites, shops and brands,       │  Online shop for a bakery            │
│ built in stages you approve.      │                                      │
│                                   │  ○─ Deposit                     30%  │
│ Tell us what you want made. …     │  │  Starts the work                  │
│                                   │  │                                   │
│ What do you want to make?         │  ○─ Design                      40%  │
│ [ Online shop for a bakery      ] │  │  Pay after you approve it         │
│ What kind of work is it?          │  │                      Halfway      │
│ [ Online shop                 v ] │  ○─ Finished shop               30%  │
│ When do you need it?  Budget (₹)  │     Pay after you approve it         │
│ [ date          ] [ optional    ] │                         Your deadline│
│                                   │                                      │
│ [ Continue with this brief ]      │  (Two halves)(Small deposit)(Three…) │
└───────────────────────────────────┴──────────────────────────────────────┘

PHONE 390
  logo-icon                         Menu
  Headline, three or four lines
  One sentence
  [ What do you want to make?      ]
  [ Continue with this brief ]          <- both visible without scrolling
  ── the file, live, below ──
  the other three fields sit inside the file, next to the lines they change
```

**Behaviour**

- The page arrives with a filled-in example, labelled **"Example plan"**. When the visitor types, the label changes to **"Your plan so far"**.
- **What do you want to make?** One line, 5 to 100 characters. It becomes the title of the file. The example text is a placeholder in the field, not a value.
- **What kind of work is it?** The options and stage names are in `payment-plans.json`. Changing it renames the stages.
- **When do you need it?** With no date, stages read "Halfway" and "Your deadline". With a date, spread the stages evenly from today and show real dates. The last stage always lands on the deadline. Dates in the past are refused in words.
- **Budget.** Optional. Without it, the plan shows percentages. With it, it shows amounts too. Never suggest a figure.
- **Payment split.** Four choices from `payment-plans.json`. "Three parts" is selected first. The number of stages is the number of payments minus one. Each amount is rounded to the paisa, and the last takes the remainder. Show paise only when they are not zero.
- Always visible under the plan: *"This is an example. Your quote sets the real stages, dates and amounts."*
- **When something changes**, the points slide along the line and amounts update in place, in 240 ms. Nothing else on the page moves. After the visitor stops for 600 ms, announce one short summary to screen readers.
- **"Continue with this brief"** goes to `/start` with every value carried over. Save the draft in `localStorage` under `nestlancer.brief.v1`, wrapped so a blocked store does not break the page.

Put the calculation in one pure function and test it against the `rounding` and `dates` cases in the fixture.

**Check that it earns its place:** if it is removed, the visitor no longer understands how payment follows approval. If your version would not lose that, it is decoration. Rework it.

---

## 6. Pages

Text in quotes is approved. Improve a line only if it stays true and gets shorter. Buttons say what happens. The main action is called **"Write your brief"** everywhere except inside the first screen's own form, and it goes to `/start`.

### Home `/`

Seven sections, each with one job:

1. **First screen: what this is.** "Websites, shops and brands, built in stages you approve." Below it: "Tell us what you want made. We send one quote, split into stages. You pay a deposit to start, then review each finished stage before the next payment opens." Then the project file.
2. **What we make.** "What we can make for you." Five full-width sheets that slide over each other as you scroll: Websites and web apps, Online shops, UI/UX design, Branding, Marketing and SEO. Each sheet: a sentence on when you need it, what you receive as a short list, and a drawing that suits that service. Every drawing is different. On a phone they are a plain list without stacking.
3. **One project, start to finish.** "What it looks like once we start." The dense screen: one large project file, labelled "Sample project", part-way through. One stage approved, one waiting for the client with files, "6 days left to review", "Approve" and "Ask for changes", a short chat with the person building it, and the next payment closed with its reason. The buttons are drawn as part of the picture and do not take focus.
4. **The rule.** Solid `#10283F`, almost empty, one white sentence: "The next payment opens only after you approve the work." Beneath it, small and light: "You have 7 days to review each stage. If we hear nothing, it counts as approved."
5. **Work.** "Projects we have built", if `FILL-IN.md` has real ones. Show one large project as a timeline, and others smaller. If there are none, use the heading "How a project unfolds" and one sample project with a visible label.
6. **Questions.** Four, already open, in two uneven columns. No accordion.
   - "What will it cost?" "There is no price list, because no two projects match. Describe yours and we send a quote. You pay nothing until you accept it."
   - "What if I don't like the work?" "Ask for changes before you approve. Two rounds are included unless your quote says otherwise, and the next payment stays closed until you approve."
   - "Who will I talk to?" "The person building your project. Your project has its own chat."
   - "When does work start?" "When you have accepted the quote and paid the deposit."
7. **Close.** The visitor's own plan again, small, with "Ready when you are." and the main button. If they have typed nothing, show only the heading and button.

### Services `/services`

One page with a section per service and a link to each. Say what the client receives, what we need from them, and typical stages. No prices or durations. Mobile apps, consulting and maintenance get one line at the end: "We also take on mobile apps, consulting and maintenance. Tell us what you need."

### How it works `/how-it-works`

The eight facts from section 2 as one long stage line, from brief to handover, with the matching part of the interface next to each point. Then a table for payments: what you pay, when it opens, when it is due, how you can pay. Include the 7-day rule and the cost of extra changes. Bad news belongs here in plain sight. `/pricing` redirects here.

### Work `/portfolio` and `/portfolio/[slug]`

- **The list** is a timeline of projects, not a grid of thumbnails. Each entry shows the type of client, what was made and how many stages it took.
- **A project page** is a timeline: what the client needed, each stage with what was delivered and the screenshot from that moment, what changed after review, and the final result. State near the top: "Client details changed to protect their privacy."
- Use real projects from `FILL-IN.md` only where the client has agreed. Otherwise build one sample project, a bakery's online shop, with drawn screens and "Sample project" next to the title, in the list and on the page.

### Blog `/blog`, `/blog/[slug]`, `/blog/category/[slug]`

- Keep all 110 posts. Copy `fixtures/blog-images/` to `apps/landing/public/images/blog/`, which matches the paths in the data. The list is made of text, with search, four categories and pages of 20. **Do not use the images in the list:** they are generic stock and make every post look alike. Show the image on the post only.
- Order: featured posts first, then file order. The data has no dates and no authors, so show neither. Show reading time.
- Show the `case-studies` category as **"Engineering stories"**. They are technical articles, not client projects, and must never appear on the Work page.
- About half the posts contain code or tables. Design both, with sideways scrolling inside the block on a phone. The post title is the only h1.
- No comments, likes, tag pages or author pages. At the end, link two posts from the same category and "Write your brief".

### About `/about`

Who we are, how we work, and what we will not do. If `FILL-IN.md` has no names or photos, keep it to a short page about how the studio works. No stock photos of people, including the current `about-hero.jpg`.

### Contact `/contact`

For questions, not projects. Name, email, subject (General, Sales, Support, Billing, Partnership), message (10 to 5,000 characters), and a marked space for the bot check. A clear line at the top sends people with a project to `/start`.

### Write your brief `/start`

The full request, as one calm page with the project file growing beside it. On a phone, the file folds into a bar at the bottom.

| Field | Rule |
|---|---|
| Title | 5 to 100 characters |
| Kind of work | 10 choices, including mobile app, consulting, maintenance and something else |
| Describe it | 20 to 5,000 characters. Offer three prompts: who is it for, what must it do, what do you have already |
| Budget from and to | Whole rupees. "From" must be more than 0, and "to" must not be lower. Tick box: "I'm flexible" |
| Start date and deadline | Both required. Deadline after start. Tick box: "I'm flexible" |
| Must-haves | Optional. Up to 20 short lines, 200 characters each |
| Anything else | Optional. Up to 2,000 characters |

- "From" may be empty when the visitor arrives from the home page. Put their figure in "to".
- Say "You can add files after you sign in."
- The button is "Create an account to send it". The visitor must know before this point that an account is needed, so say it near the top too.

### Accounts: `/register`, `/verify-email`, `/login`, `/forgot-password`, `/reset-password`

No marketing panel. The visitor's own project file sits beside the form when they have a draft. Without one, the form stands alone. Always link back to the site.

- **Register.** First and last name (2 to 50 each), email, password (8 to 64 with upper case, lower case, a number and a symbol: tick each rule as it is met), optional phone with country code, terms (required), news by email (optional, not ticked), space for the bot check.
- **Verify email.** Four states: check your inbox (the link works for 24 hours, with "Send it again"), checking, verified, link expired. With a draft, the verified state says "Your brief is saved in this browser. Sign in to send it."
- **Sign in.** Email, password, "Keep me signed in". States: wrong email or password (one message for both), email not verified (with "Send the link again"), locked after 5 wrong tries (30 minutes), account suspended, password change needed.
- **Second step.** A 6-digit code in **one** field that accepts paste and autofill (`autocomplete="one-time-code"`). Another way: "Use a backup code", up to 10 characters. Expired after 10 minutes: sign in again.
- **Forgot password.** Always answer "If there is an account for this email, we have sent a link." The link works for 1 hour.
- **Reset password.** New password with the same rules, a done state and an expired-link state.

In this static build, a small bar at the bottom of these pages and `/start` switches between states. Show it only when `NEXT_PUBLIC_DESIGN_PREVIEW=1`.

### The rest

- `/terms` and `/privacy`: take the text from `apps/web/src/app/(public)/terms` and `privacy`. Design them for reading. If the text contradicts section 2, do not rewrite it. Note it in `NEEDS.md`.
- Page not found, and something went wrong. Both offer a way on.
- `/design-index` (preview only): links to every page and every state, so the owner can review it all in one place.
- Header and footer. The header is a white bar: navy wordmark and navigation, one teal **Write your brief** button. Mark the current page with `aria-current="page"` and an underline, not colour alone. The footer is navy `#10283F` with light text, real links only, plus Contact. No social icons until there are addresses.
- A new sharing image (1200 × 630) made from the first screen. The current one says "Escrow" and must go.

### Rules for every form

Labels are always visible. Check a field when the visitor leaves it, not while typing. Errors sit next to the field, say how to fix it, and are announced. On submit, focus the first error. Keep what was typed. Design the empty, filled, error, sending and done states. Inputs are at least 16 px, so phones do not zoom in.

---

## 7. Checks before you finish

Look at the page before you say something is done. Report a table with check, target, measured result and pass or fail. If you did not measure something, write "not measured".

- **Phone.** Designed for 390 px, not squeezed. Nothing scrolls sideways at 320 px. Touch targets at least 44 px, main buttons 48 px. Nothing depends on hover.
- **Accessibility.** WCAG 2.2 AA. Text 4.5:1, control borders 3:1. Everything works by keyboard with a visible focus ring. The headings make a sensible outline.
- **Light theme.** Every page and state, by eye. Check the logo on the white header and on the navy footer.
- **Reduced motion, and no JavaScript.** The page is complete, not blank.
- **Speed**, on a production build with Lighthouse in mobile mode: LCP 2.5 s or less, layout shift 0.1 or less, total blocking time 200 ms or less. At most 200 KB of JavaScript (compressed) on the home page, or explain why not.
- **Audit.** For each page: `mkdir -p design/runs/home && cd design/runs/home && node ../../audit.mjs http://localhost:9020/ light`. Fix every FAIL. Treat every WARN as a question, and answer it in `DECISIONS.md`.
- **Truth.** Search the built pages for `escrow`, `NEED:`, `lorem`, `₹59,000`, `HealthTech`, `MedCorp`, `freelancer`, `#272A7A`, `#16B6A5`, `#14152E`, `#F3F5F9`, `#0B6F65`. The blog may contain some of these words. No other page may use the old colour hex values.
- **Code.** `pnpm --filter @nestlancer/landing type-check`, `lint` and `build` pass, along with the tests for the plan calculation.
- **The last question.** Cover the logo. Could this be another studio's site? If yes, find the section that makes it so, and change it.

---

## 8. Hand over

Write `design/HANDOFF.md`:

1. The address of `/design-index` and screenshots of every page at 1440 and 390 px.
2. What is still missing from the owner, from `NEEDS.md`.
3. What to do when the backend is connected:
   - The original redirect list from `middleware.ts`, and which app each page should finally live in. The sign-in pages currently belong to `apps/web`.
   - **The brief does not travel by itself.** The backend has no way to save a brief without an account, and `localStorage` is not shared between `nestlancer.com` and the app's address. The visitor may also open the verification email on another device. Propose a solution.
   - Which endpoint feeds each page: `POST /requests` then `POST /requests/:id/submit`, `POST /contact`, `/portfolio`, `/blog/posts`, `/auth/*`. Budget is sent in rupees.
   - The backend refuses to submit a request whose lowest budget is 0.
4. Files you added, changed and removed.

Begin with stage 1.
