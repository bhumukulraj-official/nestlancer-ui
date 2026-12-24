# Nestlancer backend: what the UI has to work with

Source: `nestlancer-api-public` at commit `b7516e8`. Everything here comes from code and schema. Where the docs disagree with the code, I followed the code.

## 1. What I read

The repo has 1,204 non-test TypeScript files. I did not read all of them line by line.

| Coverage | What |
|---|---|
| Read in full or nearly so | Prisma schema, gateway route list (638 handlers), requests, quotes, milestones and approval, payment gating and confirmation, bank transfer, overdue enforcement, messaging access and threads, notifications and preferences, 2FA, sessions, account deletion, portfolio, blog reading and interactions, contact, document PDFs |
| Read in part | Auth tokens, admin dashboards, media admin, blog admin, refunds, health checks, project duplication, email and media workers, gateway bootstrap and guards |
| Route list only | Most controllers, the webhooks service, time entries |
| Not read | Audit and CDN workers, most infrastructure libraries (logging, metrics, tracing, cache, queue, search), tests, Docker and deploy files |

The unread parts mostly run behind the scenes. I have not proved that they contain nothing the UI needs.

## 2. The product

A client portal for **one studio serving many clients**. It is not a marketplace: there are two roles, `ADMIN` (the studio) and `USER` (the client), and the code keeps to a single admin.

- Money is INR, stored in paise. The one exception is the request budget, which is entered in rupees.
- Time zone is Asia/Kolkata. The number format is en-IN, for example ₹1,48,000.
- Payment is by Razorpay, or by bank/UPI transfer with proof.

### The main journey

1. The client registers, verifies their email, and signs in.
2. They write a **request** (brief, category, budget, dates) and submit it.
3. The studio reviews it and sends one **quote**, with line items, a payment schedule and an expiry date.
4. The client accepts by agreeing to the terms and typing their name as a signature. This creates a **project** and a contract PDF.
5. The client pays the **deposit**. Work starts.
6. For each milestone, the studio delivers files, the client approves or asks for a revision, and the next payment opens.
7. At the end the client approves the project, rates it, and can leave a testimonial with consent to publish.

## 3. Statuses the UI must show

| Item | Path | Side exits |
|---|---|---|
| Request | Draft → Submitted → Under review → Quoted → Accepted → Converted to project | Changes requested (editable again), Rejected, Cancelled, Quote expired |
| Quote | Sent → Viewed → Accepted | Declined, Changes requested → Revised → Sent, Expired |
| Project | Pending payment → In progress → Review → Completed → Archived | On hold, Revision requested, Payment overdue, Suspended, Disputed, Cancelled |
| Milestone | Pending → In progress → Completed (waiting for the client) → Approved | Revision requested, Cancelled |
| Payment | Created → Pending → Processing → Completed | Pending verification (bank transfer), Failed, Refunded, Disputed, Cancelled |
| File | Pending → Processing → Ready | Failed, Quarantined |

Labels that need care:

- **Milestone `COMPLETED` means "waiting for your approval"**, not finished.
- **A `REVISED` quote cannot be accepted** until the studio sends it again. Show "Being revised" and hide Accept.
- `PENDING_CONTRACT` exists in the project enum, but I found no code that sets it.

## 4. Rules that shape screens

**Payments**
- The deposit comes first. A later payment opens only when its milestone is approved, and it is due 3 days later.
- `GET /payments/projects/:id/milestones` returns the flags the page needs: `isDeposit`, `isLocked`, `lockReason`, `canPay`, `canReviewDelivery`, `canRequestPrePaymentRevision`, `isPaidAndLocked`. Use them. Do not work these rules out in the browser.
- One Razorpay payment can be ₹1 to ₹10,00,000. Larger instalments need bank transfer.
- Bank transfer needs a reference number and 1 to 5 proof files. It then waits for the studio to check it, and the client cannot cancel during that time.
- If a payment is late: project marked overdue on day 3, 5% late fee on day 7, project suspended on day 14.

**Approval**
- The client has 7 days to respond. After that the milestone counts as approved. The countdown must be visible.
- Two revisions are included by default. Further ones cost extra.

**Messages**
- Project chat works in Pending payment, In progress, Review, Revision requested, On hold and Completed. Otherwise it is closed.
- A client can always message the studio directly. Only the studio can create groups.
- Someone removed from a group keeps access to the messages from their time in it.

**Files**
- Limits: images 10 MB, documents 20 MB, archives 100 MB, video 500 MB. SVG is refused.
- Uploads are virus scanned. If the scanner is down, files are quarantined, so "still checking" and "blocked" states are required.

**Sign-in**
- Email must be verified before the first login. The link lasts 24 hours.
- Two-factor setup returns an `otpauth://` address, not a picture. The frontend must draw the QR code.
- The 10 backup codes are shown once.
- An admin can impersonate a client. The client portal must show a clear banner and an exit.

**Forms**

| Form | Fields and limits |
|---|---|
| Register | First and last name 2–50, email, password 8–64, optional phone, terms, bot check (Turnstile) |
| Request | Title 5–100, description 20–5,000, one of 10 categories, budget min and max in rupees, start date, deadline, flexible yes/no, up to 20 requirements, up to 10 files |
| Accept quote | Terms, typed name up to 100, date, optional note up to 1,000 |
| Decline quote | Reason (budget, timeline, scope, other), optional feedback, "send me a revised quote" yes/no |
| Quote changes | A list of area (50) and request (500), plus notes (2,000) |
| Contact | Name, email, subject (5 choices), message 10–5,000, bot check |
| Project approval | Overall rating and five scores from 1 to 5, optional testimonial with publish consent |

## 5. Pages and their endpoints

All paths start with `/api/v1`. Success is `{status, data, metadata}`. Errors are `{status:"error", error:{code, message, details, requestId}}`.

### Public site
| Page | Endpoints |
|---|---|
| Home | `/portfolio/featured`, `/services`, `/system/status` |
| Services and pricing | `/services`, `/services/:slug` |
| Portfolio list and detail | `/portfolio`, `/portfolio/categories`, `/portfolio/:idOrSlug`, `/portfolio/:idOrSlug/view`, `/portfolio/:idOrSlug/like` |
| Blog list, post, category | `/blog/posts`, `/blog/posts/:slug`, `/blog/posts/:slug/related`, `/blog/posts/:slug/comments`, `/blog/categories` |
| Contact | `POST /contact` |
| Shared file | `GET` or `POST /share/:token` (POST when it has a password) |
| Check a document | `/documents/verify/:documentNumber?t=` |

### Client portal
| Page | Endpoints |
|---|---|
| Dashboard | `/users/dashboard-summary` (one call; any part can come back `null`) |
| Requests | `/requests`, `/requests/:id`, `/requests/:id/submit`, `/requests/:id/attachments` |
| Quotes | `/quotes`, `/quotes/:id`, `/quotes/:id/accept`, `/decline`, `/request-changes`, `/pdf`, `/contract`, `/contract/preview` |
| Projects | `/projects`, `/projects/:id`, `/timeline`, `/deliverables`, `/milestones`, `/projects/:id/approve` |
| Milestone review | `/progress/milestones/:id/approve`, `/progress/milestones/:id/request-revision`, `/progress/deliverables/:id/approve`, `/progress/deliverables/:id/reject` |
| Payments | `/payments`, `/payments/stats`, `/payments/projects/:id/milestones`, `/payments/create-intent`, `/payments/confirm`, `/payments/platform-accounts`, `/payments/bank-transfer/submit` |
| Invoices and documents | `/invoices`, `/invoices/:id/download`, `/documents/mine` |
| Messages | `/messages/conversations`, `/messages/threads/:id/messages`, `/messages/projects/:id`, `/messages/search`, `/messages/unread-count` |
| Notifications | `/notifications`, `/notifications/read-all`, `/notifications/preferences` |
| Settings | `/users/profile`, `/users/avatar`, `/users/sessions`, `/users/2fa/*`, `/users/data-export`, `/users/delete-account` |

### Studio admin
Dashboard, requests and capacity, quote builder, projects and milestones, payments and transfer checks, disputes, bank accounts, legal profile, messages and moderation, portfolio, blog and comments, media and quarantine, contact inbox, users and impersonation, notifications, audit log, system settings, webhooks. 314 of the 638 handlers are in the admin controller file, so this is the largest surface.

### Live updates
Socket.IO, with the token sent in the handshake. Events: `message:new`, `typing:indicator`, `conversation:view`, `notification:new`, `progress:updated`.

## 6. What the API cannot do yet

| The UI should not show | Why |
|---|---|
| Progress bars or amounts in the project list | `/projects` returns only id, title, status and created date. Those need one extra call per project |
| An "Upcoming events" widget | The API always returns an empty list |
| "Dispute this payment" for clients | It needs a completed payment and a Razorpay dispute ID. Offer "Report a problem" that opens a message |
| Blog tag pages | The filter lowercases the tag, then compares it with names stored as "TypeScript". It finds nothing |
| Blog author pages | The endpoint always returns an empty list of posts |
| Scheduled blog posts | The date is saved, but nothing publishes the post |
| Server health gauges in admin | Error rate, uptime, CPU, cache hit rate and Razorpay status are fixed values in code |
| Anything saying "escrow" | The current social share image says it. No escrow exists in the code |

## 7. Backend problems worth fixing

I changed nothing in the repo. These are ordered by how much they matter.

| # | Problem | Where |
|---|---|---|
| 1 | **Any signed-in user can listen to another client's chat or project updates** if they know the ID. The socket join only checks login | `ws-gateway/src/gateways/messaging.gateway.ts:71`, `project.gateway.ts:65` |
| 2 | **Late fees cannot be collected by Razorpay.** The fee raises the payment amount, but checkout demands the original milestone amount. Paying that cancels the record holding the fee and creates a new one without it | `payment-enforcement.service.ts:191`, `payment-intent.service.ts` |
| 3 | **Email verification tokens use `Math.random()`**, which is predictable. The 2FA login session ID does too | `registration.service.ts:40`, `email-verification.service.ts:96`, `login.service.ts:131` |
| 4 | **An account can be deleted without a password** if the request leaves it out | `services/users/src/services/account.service.ts:24` |
| 5 | **Share links ignore the allowed email list.** It is saved and never checked | `services/media/src/share/` |
| 6 | **The invoice PDF shows the wrong due date.** It prints the day payment was requested, while the real due date is 3 days later | `document-processor.service.ts`, `generateInvoicePdf` |
| 7 | **Scheduled messages misfire.** A scheduled broadcast goes out at once. A scheduled announcement never goes out | `notification-broadcast.service.ts`, `announcements.service.ts` |
| 8 | **Deleting a quote is permanent with no status check in the code**, even for an accepted one | `quotes.admin.controller.ts`, `deleteQuote` |
| 9 | **The public author list exposes email addresses** | `services/blog/src/services/authors.service.ts` |
| 10 | **"Web Application MVP" has two prices.** The base price is ₹59,000. Its line items add up to ₹3,60,000 | `seed/payloads/commerce/service-packages.json` |

## 8. The frontend you already have

`nestlancer-frontend-public` is a working monorepo: Next.js 14, React 18, Tailwind 3, with a typed API client generated from this backend. It has three apps: `landing`, `web` (client portal) and `admin`. Most of the pages above already exist.

What holds it back visually:

- **Four unrelated looks.** The shared theme is violet, the public pages teal, the client dashboard blue, and the admin a different teal.
- **None of them starts from the logo**, which is navy and teal. Your PDFs already use those colours.
- **Two public sites that overlap.** Both apps have home, about and contact pages. `landing` also lists `/blog` and `/portfolio`, but its middleware sends those, and the sign-in pages, to `web`.
- **Proof is thin.** Portfolio images are stock photos, and the seeded clients and testimonials look like demo data. They must not be shown as real.
