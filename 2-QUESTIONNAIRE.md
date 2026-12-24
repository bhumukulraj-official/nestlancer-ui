# Nestlancer UI questionnaire

This is the plain version of `2-QUESTIONNAIRE.html`. Use one or the other.

Put an `x` in the brackets, like `[x]`. Skip any question you like: I will use the choice marked *suggested*, or decide myself if none is marked. Questions marked **needed** have the biggest effect on the result.

## Scope

What the prompt should cover.

### 1. What should happen to the frontend you already have? (needed)

You have a working Next.js frontend. Its data layer is already connected to this backend, but its four looks do not match.

- [ ] Keep the code, replace the design *(suggested)*: Keeps the API client, sign-in and forms. Fastest way to a working result.
- [ ] Start a new frontend: Clean code, but every connection to the backend is built again.
- [ ] Design first, code later: Static pages to agree the look. Nothing connects to the backend yet.
- Other, or a note:

### 2. Which parts should the prompt cover? (needed)

Choose all that apply.

- [ ] Public website *(suggested)*: Home, services, pricing, portfolio, contact
- [ ] Sign up and sign in *(suggested)*: Register, verify email, two-factor, reset password
- [ ] Client portal *(suggested)*: Requests, quotes, projects, payments, messages
- [ ] Studio admin: The largest part: about half of all API routes
- [ ] Emails and PDFs: Templates live in the backend, not the frontend
- Other, or a note:

### 3. Which part comes first?

The first part sets the design for the rest.

- [ ] Public website *(suggested)*: It brings in new clients
- [ ] Client portal: It is what paying clients use every week
- [ ] Studio admin: It is what you use every day
- Other, or a note:

### 4. Who will run the prompt? (needed)

This changes how it is written.

- [ ] An AI coding agent in the project folder *(suggested)*: For example Claude Code, Cursor or Codex
- [ ] Arena Agent Mode, in this chat: I build it here
- [ ] A page builder such as v0 or Lovable: Shorter prompts, one page at a time
- [ ] A person: A designer or developer uses it as a brief
- Other, or a note:

### 5. You have two public websites. Which one stays?

Home, about, portfolio, blog and contact exist in both the landing app and the client portal app.

- [ ] The landing app *(suggested)*: The portal app then holds only signed-in pages
- [ ] The portal app: One app for everything, and the landing app is retired
- [ ] Keep both: Both need the same design work
- Other, or a note:

## Visitors

Who the pages are for.

### 6. Who is your most important visitor? (needed)

Choose one. The page is written for this person.

- [ ] A startup founder: Needs a first product built
- [ ] A small business owner: Needs a website, shop or app, and is not technical
- [ ] A product or marketing manager: Works at a larger company and must justify the choice
- [ ] Another agency: Hands over work it cannot do itself
- Other, or a note:

### 7. Where are most of your clients?

Affects currency, wording and contact options.

- [ ] India
- [ ] Outside India
- [ ] Both, about equally
- Other, or a note:

### 8. What is the one action a visitor should take? (needed)

Sending a project request needs an account and a verified email first. The contact form does not.

- [ ] Send a project request: Starts the full process, but takes the most effort
- [ ] Fill in the contact form *(suggested)*: Easiest to finish. You follow up yourself
- [ ] Book a call: Needs a booking tool. The backend has none
- [ ] Message you on WhatsApp: Needs your number. The backend has no link to it
- Other, or a note:

### 9. What worries people most before they hire you?

The first screen should answer this.

- [ ] The money: Paying a deposit and getting nothing
- [ ] Silence: Not knowing what is happening after they pay
- [ ] Quality: Whether the work will be good enough
- [ ] Time: Whether it will be late
- [ ] Price: Whether the final bill will grow
- Other, or a note:

### 10. Who is behind Nestlancer? (needed)

Decides whether the site says “I” or “we”.

- [ ] One person
- [ ] A small team, 2 to 5
- [ ] A larger team
- [ ] One person who brings in others when needed
- Other, or a note:

## Services and prices

### 11. Which services do you want more of?

Choose up to three to lead with.

- [ ] Websites and web apps
- [ ] Mobile apps
- [ ] Online shops
- [ ] UI/UX design
- [ ] Branding
- [ ] Marketing and SEO
- [ ] Consulting
- [ ] Maintenance
- Other, or a note:

### 12. How should prices appear?

The backend already supports packages with a base price, number of days and add-ons.

- [ ] Packages with a “from” price *(suggested)*: Filters out people who cannot afford it
- [ ] Budget ranges only: For example, most projects fall between X and Y
- [ ] No prices: Every visitor has to ask
- Other, or a note:

### 13. What does “Web Application MVP” cost? (needed)

The backend says ₹59,000, but its own line items add up to ₹3,60,000.

- [ ] ₹59,000
- [ ] ₹3,60,000
- [ ] Neither. I will write the right price below
- [ ] Remove this package
- Other, or a note:

## Proof

The site will show only what is true.

### 14. What real proof do you have today? (needed)

Choose all that apply. The current portfolio uses stock photos, so I count it as sample content.

- [ ] Finished projects I can name
- [ ] Finished projects I must keep anonymous
- [ ] Screenshots of real work
- [ ] Quotes from clients, with permission
- [ ] Real results in numbers
- [ ] Photos of me or the team
- [ ] None yet
- Other, or a note:

### 15. Where proof is missing, what should the page do?

- [ ] Show the client portal itself *(suggested)*: Visitors see how a project runs before they pay
- [ ] Show a sample project, clearly labelled as a sample
- [ ] Leave the section out until there is something real
- Other, or a note:

### 16. What about the blog?

The backend holds 110 posts. Many are for developers, for example on Kubernetes costs, not for people who hire a studio.

- [ ] Keep only posts a client would read *(suggested)*: Fewer posts that suit your visitor
- [ ] Keep all of them
- [ ] Launch without a blog
- Other, or a note:

## Look

Pick by eye. You can add a note to any answer.

### 17. What should happen to the logo?

A bird rising from a nest, in navy and teal.

- [ ] Keep it as it is *(suggested)*
- [ ] Keep the bird, redraw the word
- [ ] Design a new one
- Other, or a note:

### 18. Which colours? (needed)

- [ ] Deep Teal Studio *(suggested)*: Deep teal `#0B7169` for buttons and links, ink navy `#10283F` for text, soft white pages. See `design/COLOR-SYSTEM.md`
- [ ] Logo colours: navy and teal: Matches the logo hex values. Retired, because those colours fail contrast
- [ ] Navy, with a warm accent: Teal stays in the logo and marks success
- [ ] Deep green and stone: A clear break from today
- [ ] Show me new options: I propose three palettes
- Other, or a note:

### 19. Which first screen feels right? (needed)

These show structure only, not final design.

- [ ] The project file *(suggested)*: The page is laid out like one real project: brief, quote, milestones, payments
- [ ] The big statement: One large sentence and a lot of space
- [ ] The work first: Projects fill the screen, and words come second
- [ ] The conversation: Opens with the questions a client asks, answered plainly
- Other, or a note:

### 20. Which lettering?

Each one is free and includes the ₹ sign.

- [ ] Schibsted Grotesk: Clear, newspaper roots
- [ ] Anek Latin *(suggested)*: Drawn in India, with matching Telugu and Devanagari
- [ ] Familjen Grotesk: A little unusual
- [ ] Source Serif 4: Bookish and calm
- [ ] Archivo, wide: Strong and loud
- Other, or a note:

### 21. Light or dark?

- [ ] Light website. Portal with both
- [ ] Light everywhere *(suggested)*: Deep Teal Studio is a light palette. Add a separate dark theme later, do not invert these colours
- [ ] Dark everywhere
- [ ] Both, everywhere
- Other, or a note:

### 22. What should people remember?

One special moment on the home page.

- [ ] A payment plan they can try *(suggested)*: Type a budget and watch it split into deposit and milestones. Uses your real presets
- [ ] A brief that becomes a project: Scrolling turns a short brief into a quote, then milestones, then delivery
- [ ] A nest being built: The logo’s nest gains a strand with each finished milestone
- [ ] Nothing special: Just a clear, fast page
- Other, or a note:

### 23. How much movement?

People who switch off animation will always get a still version.

- [ ] Almost none
- [ ] One special moment, the rest quiet *(suggested)*
- [ ] Lively throughout
- Other, or a note:

## Client portal

Skip this section if the portal is not in scope.

### 24. What should a client see first after signing in?

- [ ] What they need to do next *(suggested)*: For example: approve milestone 2, pay by 14 March
- [ ] How far each project has got
- [ ] What they have paid and what is left
- [ ] Latest messages
- Other, or a note:

### 25. How full should the screens be?

- [ ] Roomy: Best for people who visit now and then
- [ ] Balanced *(suggested)*
- [ ] Dense: Best for daily use
- Other, or a note:

### 26. What do clients mostly use?

- [ ] Phone
- [ ] Computer
- [ ] Both
- [ ] I don’t know: I will design both with equal care
- Other, or a note:

### 27. Which languages at launch?

The backend stores a language setting, but its text is in English.

- [ ] English only *(suggested)*
- [ ] English and Hindi
- [ ] English and Telugu
- [ ] All three
- Other, or a note:

## How we work

### 28. The analysis found backend problems. What should the prompt do about them? (needed)

For example, late fees cannot be collected online, and signed-in users can listen in on other projects.

- [ ] Frontend only: Work around them and leave the backend alone
- [ ] Write a separate prompt for the backend fixes *(suggested)*: Keeps the two jobs apart
- [ ] Fix them in the same prompt: One longer job
- Other, or a note:

### 29. How often should the agent stop for your approval?

- [ ] At each main decision *(suggested)*: Direction, wording, first screen, final check
- [ ] Once, after the first screen
- [ ] Never. Show me the finished result
- Other, or a note:

## In your words

All optional.

### 30. Three websites you like, and what you like about each

For example: “linear.app, for how quiet the pages are”

Answer:

### 31. Anything you do not want to see

Colours, styles, words or competitors’ sites

Answer:

### 32. Facts the site may use

City, contact email, WhatsApp number, year started, projects finished, names. Leave out anything you do not want public

Answer:

### 33. Any other request

Answer:
