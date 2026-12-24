# Nestlancer Design System

**Direction:** 01 / Deep Teal Studio  
**Status:** Colour source for this kit  
**Applies to:** Marketing website now. Client Project Hub later.

This file replaces the old logo-hex palette. Use its colours. `PROMPT.md` still wins on layout, type, copy, page list, and the rule that the client portal is out of scope.

Notes for this build:

- The public site is light. Do not invent a dark theme by inverting these colours.
- Keep the logo as it is. Do not recolour it to these hex values.
- Deep teal `#0B7169` on navy `#10283F` is only 2.56:1. Do not put a teal-filled button on a navy surface unless it has a light ring or outline that meets 3:1.
- Mist `#D8E3EA` is decorative. Fields and controls use the teal control border.

---

# Nestlancer Design System

**Direction:** 01 / Deep Teal Studio  
**Status:** Proposed design specification  
**Applies to:** Marketing website and client Project Hub

## 1. Design intent

Create a cohesive experience for a product studio: confident and clear in marketing, calm and practical in the client portal. Build on Nestlancer’s existing teal-and-navy marketing direction rather than introducing an unrelated identity.

### Principles

1. **Clarity first:** make services, next steps, project status and payment information easy to find.
2. **One primary action:** give each screen a clear next step; use teal deliberately.
3. **Quiet surfaces:** use light backgrounds and white cards to support readable, content-heavy interfaces.
4. **Consistency across touchpoints:** use shared color, typography, spacing and component tokens in the website and portal.
5. **Accessible by design:** test real foreground/background pairs and interface states; never communicate status using color alone.

These are recommendations, not a record of an approved or already implemented brand system.

## 2. Color system

### Core palette

| Token | Color | Hex | Intended use |
|---|---|---|---|
| `brand-primary` | Deep teal | `#0B7169` | Primary buttons, active navigation, important links |
| `brand-primary-hover` | Dark teal | `#085A54` | Hover and pressed background for primary buttons |
| `text-primary` | Deep ink navy | `#10283F` | Headings, primary copy, dark hero and footer backgrounds |
| `text-secondary` | Slate | `#425466` | Supporting copy, descriptions, metadata |
| `surface-page` | Soft white | `#F7F9FB` | Page and portal canvas |
| `surface-card` | White | `#FFFFFF` | Cards, forms, dialogs, header |
| `border-decorative` | Mist | `#D8E3EA` | Decorative card borders and separators |
| `border-control` | Deep teal | `#0B7169` | Visible control boundaries on light surfaces; verify in context |
| `focus-ring` | Deep teal | `#0B7169` | Keyboard focus on light surfaces; adapt for dark or teal backgrounds |

Use navy, soft white and white for most of the interface. Reserve teal for emphasis and interactive elements. An approximate light-background dominant balance is a useful starting point, not a fixed percentage or accessibility requirement.

### Semantic colors

| Meaning | Foreground | Background | Example label |
|---|---|---|---|
| Success | `#13734F` | `#E6F5EE` | ✓ Paid / Completed |
| Warning | `#875400` | `#FFF4D6` | ! Due soon / Action required |
| Error | `#B42318` | `#FEF3F2` | ! Failed / Overdue |
| Neutral | `#425466` | `#F7F9FB` | Pending / Draft |

Always include a readable label; use an icon or shape where useful. Don't rely on color alone. Define informational and chart colors separately as needed rather than reusing status colors arbitrarily.

### CSS tokens

```css
:root {
  color-scheme: light;

  --brand-primary: #0B7169;
  --brand-primary-hover: #085A54;
  --text-primary: #10283F;
  --text-secondary: #425466;
  --surface-page: #F7F9FB;
  --surface-card: #FFFFFF;
  --border-decorative: #D8E3EA;
  --border-control: #0B7169;
  --focus-ring: #0B7169;

  --success-text: #13734F;
  --success-bg: #E6F5EE;
  --warning-text: #875400;
  --warning-bg: #FFF4D6;
  --danger-text: #B42318;
  --danger-bg: #FEF3F2;

  --font-sans: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --radius-sm: 0.375rem;
  --radius-md: 0.75rem;
  --radius-lg: 1rem;
  --shadow-card: 0 8px 28px rgb(16 40 63 / 0.06);
  --content-max: 72rem;
}
```

Use purpose-based tokens in application code rather than repeating hardcoded hex values. Maintain a separate theme definition if dark mode is added; do not simply invert these colors.

## 3. Typography

Use a clean sans-serif typeface. Start with the system font stack above; a licensed brand typeface can replace it after approval. Favor clear, direct copy over decorative typography.

| Role | Suggested size | Weight | Line height | Use |
|---|---:|---:|---:|---|
| Display | `clamp(2.5rem, 5vw, 4rem)` | 700–800 | 1.05–1.15 | Marketing hero |
| Heading 1 | `clamp(2rem, 4vw, 3rem)` | 700 | 1.1–1.2 | Main page heading |
| Heading 2 | `clamp(1.5rem, 3vw, 2.25rem)` | 700 | 1.2 | Sections |
| Heading 3 | `1.25rem` | 650–700 | 1.3 | Cards and subsections |
| Body | `1rem` | 400 | 1.5–1.65 | General content |
| Supporting | `0.875rem` | 400–600 | 1.4–1.5 | Metadata and help text |
| Label / button | `0.875–1rem` | 600–700 | 1.25–1.4 | Inputs, controls |

- Keep body copy left aligned and line lengths comfortable, typically around 60–75 characters.
- Use sentence case for buttons and headings. Reserve all-caps for short eyebrow labels; add letter spacing and avoid using it for long text.
- Maintain heading order and semantic HTML independent of visual size.
- Allow text to resize and wrap without clipping or loss of function.

## 4. Layout and spacing

### Spacing scale

Use a consistent 4px-based scale: `4`, `8`, `12`, `16`, `24`, `32`, `48`, `64`, `96` px. Prefer larger vertical spacing for marketing sections and compact, consistent spacing for the portal.

| Element | Suggested spacing |
|---|---|
| Page container | Max `72rem`; centered |
| Mobile horizontal padding | `1rem–1.5rem` |
| Desktop horizontal padding | `1.5rem–2rem` |
| Marketing section vertical padding | `clamp(3rem, 7vw, 6rem)` |
| Card padding | `1.25rem–1.5rem` |
| Form field gap | `1rem` |
| Compact portal table cell padding | `0.75rem–1rem` |

Use responsive grids that collapse when content no longer fits. Avoid fixed widths for text, forms and buttons. Marketing pages can use a wide single-column hero or a two-column layout; portal pages should prioritize task content over decorative space.

### Shape and elevation

- Small controls and badges: `6px` radius.
- Buttons, inputs and cards: approximately `8–12px` radius.
- Large feature panels: approximately `16px` radius.
- Use light shadows sparingly. Prefer spacing and subtle borders over heavy elevation.
- Decorative mist borders must not be the only visual boundary of an input or other control where a visible boundary is required.

## 5. Marketing website

### Header

- White surface; navy brand and navigation.
- One teal primary CTA, such as **Start your project**.
- Provide an accessible mobile menu button with a visible label or accessible name.
- Indicate the current page with more than color alone, such as an underline and `aria-current="page"`.

### Hero

- Preferred expression: deep navy background, white heading, light supporting text and one deep-teal CTA.
- Alternative: soft-white background with navy heading and teal CTA.
- Keep the message specific: what Nestlancer builds, for whom, and what happens next.
- Check the contrast of every text color used over navy, imagery or gradients. The preview is illustrative, not production-ready copy.

### Services, work and pricing

- Alternate soft-white and white surfaces to organize sections without visual clutter.
- Use cards with concise titles, concrete descriptions and clear links.
- Let project imagery and screenshots provide variety; do not tint all portfolio work teal.
- Distinguish any recommended offer with text and structure as well as color. Avoid implying fixed pricing beyond the scope actually offered.

### Footer

Use a navy background with light, contrast-checked text. Include contact, service and legal links; keep link focus states clearly visible on the dark surface.

## 6. Client Project Hub

### Overall structure

- Light page canvas with white content cards; use navy for headings and slate for supporting text.
- Keep navigation, project milestones, invoices, files and communication visually predictable.
- Use teal for the current location and primary task. Reinforce selection using a label, icon, border or other non-color cue.
- Show project and payment states as labeled badges. Use status colors consistently across screens.

### Tables and data

- Use clear column labels and human-readable dates, amounts and statuses.
- Keep payment amounts and important actions easy to scan; allow horizontal scrolling when a table cannot fit at narrow widths.
- Do not rely on color alone in charts; use direct labels, patterns or other distinguishing cues.
- Provide loading, empty, error and success states that explain what a user can do next.

### Forms

- Use persistent, visible labels; placeholders are examples, not label replacements.
- Place instructions and errors near their relevant field, and associate them programmatically.
- Ensure input boundaries and focus indicators contrast with adjacent surfaces. Use visible error text and an icon where helpful, not red alone.

## 7. Components and interaction states

### Primary button

- Default: `#0B7169` background and white text.
- Hover/pressed: `#085A54` background and white text; validate the implemented state.
- Focus: clearly visible focus indicator that contrasts with its adjacent colors. On teal or dark backgrounds, use a contrasting outer ring or a two-color ring.
- Disabled: visibly distinguish and convey the disabled state programmatically; do not rely only on reduced opacity. Explain why an action is unavailable when useful.
- Labels should describe the action: **Start your project**, **View invoice**, **Upload file**.

### Secondary button

Use a white or transparent background, navy text and a visible outline. Check the outline and text against their actual neighboring colors. Reserve secondary styling for actions that are less important than the primary CTA.

### Links

Use deep teal on light surfaces where contrast is sufficient. Underline inline links or otherwise give them a persistent non-color distinction. Provide visible hover and keyboard-focus states.

### Cards

Use white surfaces, a restrained mist border or subtle shadow, and clear heading hierarchy. If the entire card is interactive, make its click target and focus state unambiguous and avoid nested interactive elements.

### Status badge

Use a short visible label, semantic foreground/background pair and optional icon. Status changes must not depend on users identifying color differences alone.

## 8. Accessibility and contrast

The following flat, opaque color pairs were calculated using the WCAG relative-luminance method. Ratios are rounded for display; evaluate the unrounded ratio against the applicable threshold.

| Foreground | Background | Ratio | Normal-text result |
|---|---|---:|---|
| `#10283F` | `#F7F9FB` | 14.24:1 | Pass AA and AAA |
| `#425466` | `#F7F9FB` | 7.39:1 | Pass AA and AAA |
| `#FFFFFF` | `#0B7169` | 5.87:1 | Pass AA |
| `#0B7169` | `#FFFFFF` | 5.87:1 | Pass AA |
| `#13734F` | `#E6F5EE` | 5.19:1 | Pass AA |
| `#875400` | `#FFF4D6` | 5.81:1 | Pass AA |
| `#B42318` | `#FEF3F2` | 6.05:1 | Pass AA |

WCAG 2.2 AA generally requires **4.5:1** for normal text and **3:1** for large text, with exceptions. Visual information necessary to identify UI components and their states generally requires **3:1** contrast against adjacent colors, with exceptions. These color-pair checks do not certify complete accessibility or every component state.

### Implementation checklist

- [ ] Test actual text, links, icons, control boundaries and focus indicators against their adjacent backgrounds.
- [ ] Check button hover, active, focus and disabled states in context.
- [ ] Verify keyboard navigation, focus order, visible focus and screen-reader names.
- [ ] Test zoom, responsive reflow and text resizing without clipped content or lost functionality.
- [ ] Check charts and status indicators without relying only on color.
- [ ] Test text over imagery, overlays and gradients in the actual interface.
- [ ] Validate with representative users, including users with accessibility needs.

References: [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), [Atlassian color foundations](https://atlassian.design/foundations/color), and [Figma contrast checker](https://www.figma.com/color-contrast-checker/).

## 9. Content and imagery

- Voice: straightforward, collaborative and confident; avoid jargon, exaggerated promises and unsupported claims.
- Write concrete action labels and explain what happens after a user clicks.
- Use authentic product screenshots and project imagery where permission is available.
- Keep decorative graphics subtle. Do not place essential text inside images when it can be rendered as HTML.
- Describe meaningful images with useful alternative text; use empty alternative text for purely decorative imagery.

## 10. Handoff and validation

1. Review the accompanying `Nestlancer_Color_Preview.html` as an illustrative direction.
2. Apply these tokens to a high-fidelity homepage, pricing page and representative Project Hub screen.
3. Confirm typography, actual copy, mobile behavior and the brand identity with stakeholders.
4. Test actual implementations against accessibility requirements, including all interactive states.
5. Roll out shared tokens and components incrementally; validate production screens rather than assuming the palette alone establishes compliance.

**Related research:** `Nestlancer_Color_Scheme_Research.md`.
