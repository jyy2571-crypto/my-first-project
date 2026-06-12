---
id: pip
name: Pip
country: KR
category: kids-focus-companion
homepage: ""
primary_color: "#fee500"
logo:
  type: text
  slug: pip
verified: "2026-06-12"
omd: "0.1"
ds:
  name: "Pip Design System"
  description: "Warm, quietly-bright companion UI for kids who freeze at the start of a task — flat, calm surfaces carried by a single sparse accent."
runtime_deps:
  icons: "@phosphor-icons/react"
  fonts: [Pretendard, "Gowun Dodum"]
tokens:
  source: prose-derived
  extracted: "2026-06-09"
  components_harvested: true
  colors:
    primary: "#fee500"
    accent-yellow: "#fae100"
    highlight-yellow: "#faeb00"
    base: "#1e1e1e"
    canvas: "#ffffff"
    error: "#e02000"
    link: "#2196f3"
    success: "#47b881"
    warning: "#ff9800"
    text-primary: "#222222"
    text-standard: "#333333"
    text-secondary: "#666666"
    text-muted: "#808080"
    text-light: "#999999"
    text-lightest: "#bbbbbb"
    surface-elevated: "#f8f8f8"
    surface-fill: "#f0f0f0"
    border: "#e5e5e5"
    footer-fill: "#eeeeee"
    dark-pill: "#111111"
    on-primary: "#000000"
  typography:
    family: { sans: "Pretendard", display: "Gowun Dodum", mono: "SF Mono" }
    display-hero:  { size: 36, weight: 800, lineHeight: 1.25, use: "Splash screens, marketing — Gowun Dodum" }
    display-large: { size: 28, weight: 700, lineHeight: 1.30, use: "Service section titles — Gowun Dodum" }
    heading-large: { size: 22, weight: 700, lineHeight: 1.36, use: "Screen titles, major sections" }
    heading:       { size: 20, weight: 600, lineHeight: 1.40, use: "Navigation titles, modal headers" }
    title:         { size: 18, weight: 600, lineHeight: 1.44, use: "Friend names, chat room titles" }
    body:          { size: 16, weight: 400, lineHeight: 1.50, use: "Chat messages, descriptions" }
    body-small:    { size: 14, weight: 400, lineHeight: 1.57, use: "Secondary info, metadata" }
    caption:       { size: 13, weight: 400, lineHeight: 1.54, use: "Timestamps, status text" }
    caption-small: { size: 12, weight: 400, lineHeight: 1.50, use: "Fine print, badges" }
    micro:         { size: 11, weight: 400, lineHeight: 1.45, use: "Tab bar text, smallest labels" }
  spacing: { xs: 4, sm: 8, md: 12, base: 16, lg: 20, xl: 24, xxl: 32, section: 48 }
  rounded: { sm: 4, md: 12, lg: 20, full: 9999 }
  shadow:
    minimal: "0px 1px 3px rgba(0,0,0,0.04)"
    subtle: "0px 2px 6px rgba(0,0,0,0.08)"
    elevated: "0px 4px 12px rgba(0,0,0,0.12)"
  components:
    button-primary: { type: button, bg: "#fee500", fg: "#000000", radius: 12, padding: "12px 20px", font: "16px/600", use: "Primary CTA — the buddy's main invitation" }
    button-accent-pill: { type: button, bg: "#fae100", fg: "#000000", radius: 16, padding: "7px 13px", font: "13px/700", use: "Accent CTA, bordered yellow pill (rare promo surface)" }
    button-dark-pill: { type: button, bg: "#111111", fg: "#ffffff", radius: 16, padding: "7px 8px", font: "13px/700", use: "Dark CTA paired with accent yellow pill" }
    button-nav-pill: { type: button, bg: "#ffffff", fg: "#000000", radius: 9999, padding: "3px 14px", font: "16px/700", use: "Top-nav active item" }
    button-secondary: { type: button, bg: "transparent", fg: "#333333", radius: 12, padding: "12px 20px", font: "16px/600", use: "Secondary outline action" }
    button-footer-pill: { type: button, bg: "#eeeeee", fg: "#000000", radius: 24, padding: "10px 20px", font: "12px/400", use: "Footer link pill" }
    button-danger: { type: button, bg: "#e02000", fg: "#ffffff", radius: 12, padding: "12px 20px", font: "16px/600", use: "Destructive actions" }
    input-default: { type: input, bg: "#ffffff", fg: "#222222", radius: 12, padding: "12px 16px", font: "16px/400", use: "Form fields" }
    input-chat: { type: input, bg: "#f0f0f0", fg: "#222222", radius: 20, padding: "10px 16px", font: "16px/400", use: "Chat composer" }
    input-search: { type: input, bg: "#f0f0f0", fg: "#222222", radius: 20, padding: "10px 16px 10px 40px", font: "14px/400", use: "Search bar" }
    card-standard: { type: card, bg: "#ffffff", radius: 12, padding: "16px", use: "Most surfaces — barely-there shadow" }
    card-bordered: { type: card, bg: "#ffffff", radius: 12, padding: "16px", use: "Inline content cards, 1px border" }
    bubble-child: { type: card, bg: "#fee500", fg: "#333333", radius: 18, padding: "8px 12px", font: "14px/400", use: "Child's own words bubble, right-aligned asymmetric radius" }
    bubble-buddy: { type: card, bg: "#ffffff", fg: "#333333", radius: 18, padding: "8px 12px", font: "14px/400", use: "Pip speaking, left-aligned bubble" }
    bubble-system: { type: card, bg: "#f0f0f0", fg: "#999999", radius: 9999, padding: "4px 12px", font: "12px/400", use: "Quiet system notice in dialogue" }
    badge-notification: { type: badge, bg: "#e02000", fg: "#ffffff", radius: 9999, padding: "2px 6px", font: "11px/700", use: "Unread count" }
    badge-tag: { type: badge, bg: "#f0f0f0", fg: "#666666", radius: 4, padding: "2px 6px", font: "11px/500", use: "Generic metadata tag" }
    tab-top: { type: tab, bg: "#ffffff", fg: "#999999", padding: "12px 16px", font: "14px/600", active: "#333333 text + 2px bottom border #333333", use: "Top tab bar" }
    listItem-row: { type: listItem, fg: "#222222", padding: "0 16px", use: "List row, 64px height, 48px rounded-square avatar" }
---

## 1. Visual Theme & Atmosphere

Pip is a quiet companion for the moment a child freezes at the start of a task — it doesn't push, it sits down beside them and says *"딱 5분만 같이 해볼까?"* (shall we just do five minutes together?). The interface is a calm, uncluttered canvas where the buddy's gentle voice takes center stage, warmed by a single accent yellow (`#FEE500`). This isn't a loud, attention-grabbing yellow; it is used sparingly — like a small patch of sunlight a seed (pip, 씨앗) grows toward — present and warm, never overwhelming.

The design philosophy is "막막한 순간, 곁에 있기" (being right there in the overwhelming moment). Every decision serves reassurance and one small first step -- the interface should be quiet enough that an anxious child isn't overstimulated, yet warm enough that they feel someone is beside them. Pip's dialogue bubbles are the defining UI element: the buddy speaks on one side, the child on the other, framing the whole experience as "us, together" (우리, 같이) -- never "you, monitored."

Typography pairs a neutral, highly legible UI face (Pretendard) for everyday text with a soft, rounded display face (Gowun Dodum) for the buddy's warmest moments -- onboarding, empty states, celebrations. The overall aesthetic is flat, warm, and quietly bright. Minimal shadows, minimal gradients, hierarchy carried by gentle background layering and the one sparse accent.

**Key Characteristics:**
- A single warm yellow (`#FEE500`) as the only brand accent -- used sparingly, like sunlight a seed grows toward
- Pretendard for legible everyday UI -- calm and unbranded so the buddy's words feel personal
- Gowun Dodum (rounded, OFL open-source) for the buddy's warmest display moments
- Dialogue bubble-centric UI: child on one side, buddy on the other -- the defining "us, together" pattern
- Flat design with minimal shadow -- depth through background color layering, not elevation
- Near-black (`#1E1E1E`) base instead of pure black -- subtle warmth, never harsh on an anxious reader
- 12px border-radius as the universal standard for interactive elements -- soft, never sharp
- Sparse-accent discipline: the yellow is intentionally rare so it stays meaningful

## 2. Color Palette & Roles

### Primary
- **Pip Yellow** (`#FEE500`): The single brand accent — the buddy's warmth and the primary CTA. Used sparingly so it stays meaningful, like sunlight a seed grows toward.
- **Warm Near-Black** (`#1E1E1E`): Brand base color. Wordmark, symbol, primary text in brand contexts — warmer and gentler than pure black.
- **Pure White** (`#ffffff`): Canvas, card surfaces, the buddy's dialogue bubbles.

### Dialogue-Specific
- **Child Bubble** (`#FEE500`): Warm yellow -- the child's own words, gently highlighted.
- **Buddy Bubble** (`#ffffff`): Clean white with a subtle `#E5E5E5` border -- Pip speaking, calm and quiet.
- **System Message** (`#F0F0F0`): Gentle dividers and quiet notices, never alarming.
- **Highlight** (`#FAEB00`): Reserved warm yellow for the rare moment that needs a soft glance.

### Semantic
- **Error Red** (`#E02000`): Error messages and destructive actions -- used plainly, without scolding.
- **Link Blue** (`#2196F3`): Hyperlinks within content.
- **Success Green** (`#47B881`): Completion and "we did it together" states.
- **Warning Orange** (`#FF9800`): Attention-needed states.

### Neutral Scale
- **Text Primary** (`#222222`): Names, titles, strong labels.
- **Text Standard** (`#333333`): Body text, the buddy's words. The workhorse.
- **Text Secondary** (`#666666`): Secondary labels, descriptions.
- **Text Muted** (`#808080`): Status text, placeholder-level text.
- **Text Light** (`#999999`): Captions, timestamps, quiet system messages.
- **Text Lightest** (`#BBBBBB`): Disabled text, hint text.

### Surface & Borders
- **Surface Elevated** (`#F8F8F8`): Subtle elevation through background shift.
- **Surface Fill** (`#F0F0F0`): Secondary surfaces, search bars, disabled fields.
- **Border Default** (`#E5E5E5`): Standard borders, dividers, input outlines.
- **Border Subtle** (`#F0F0F0`): Lightest borders, gentle separation.
- **Overlay** (`rgba(0,0,0,0.4)`): Modal backdrops -- light enough to keep context visible.

## 3. Typography Rules

### Font Family
- **UI Primary**: `Pretendard, -apple-system, BlinkMacSystemFont, "Noto Sans KR", Roboto, sans-serif`
- **Monospace**: `"SF Mono", SFMono-Regular, Menlo, Consolas, monospace`
- **Brand Display**: `"Gowun Dodum", Pretendard, sans-serif` -- the buddy's warmest moments: onboarding, empty states, celebrations

Pretendard (OFL) provides a neutral, geometric-humanist Latin with excellent Hangul and a full weight range (100–900) — the calm, legible base for everyday UI. Gowun Dodum (OFL) is a soft, rounded Hangul face used only for brand display moments to add gentle warmth. Note: Gowun Dodum ships a single weight (400); where the scale calls for heavier display weights, the stack falls back to Pretendard, so Pip's headlines read warm rather than loud.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|----------------|-------|
| Display Hero | Gowun Dodum | 36px | 800 | 1.25 | normal | Splash screens, onboarding |
| Display Large | Gowun Dodum | 28px | 700 | 1.30 | normal | Section titles, celebrations |
| Heading Large | Pretendard | 22px | 700 | 1.36 | normal | Screen titles, major sections |
| Heading | Pretendard | 20px | 600 | 1.40 | normal | Navigation titles, modal headers |
| Title | Pretendard | 18px | 600 | 1.44 | normal | Names, card titles |
| Body | Pretendard | 16px | 400 | 1.50 | normal | The buddy's words, descriptions |
| Body Small | Pretendard | 14px | 400 | 1.57 | normal | Secondary info, metadata |
| Caption | Pretendard | 13px | 400 | 1.54 | normal | Timestamps, status text |
| Caption Small | Pretendard | 12px | 400 | 1.50 | normal | Fine print, badges |
| Micro | Pretendard | 11px | 400 | 1.45 | normal | Tab bar text, smallest labels |

### Principles
- **Neutral face for the everyday**: Pretendard stays calm and unbranded so the buddy's words read as a friend talking, not a product announcing. The child should never feel "handled" by a designed interface.
- **Rounded face for warmth**: When Pip speaks its warmest lines (onboarding, empty states, "we did it" moments), Gowun Dodum's soft curves add gentleness. Everywhere else, Pretendard stays quiet.
- **Weight restraint**: Most UI uses 400-500 weight. Bold (700) only for names, titles, and the rare celebratory headline. A calm app for an anxious child needs typographic quiet, not emphasis competition.

## 4. Component Stylings

### Buttons

Pip uses two warm yellows sparingly: `#FEE500` for the primary CTA (the buddy's main invitation) and `#fae100` for a slightly softer accent CTA. Bordered (2px solid) pills are reserved for the rare promotional surface — kept sparse so the accent stays meaningful.

**Primary CTA**
- Background: `#FEE500`
- Text: `#000000`
- Border: none
- Radius: 12px
- Padding: 12px 20px
- Font: 16px / 600 / Pretendard
- Disabled: opacity 0.5
- Use: The buddy's main invitation (예: `같이 해볼까?`) — the single most important warm action on a screen

**Accent Pill (Bordered)**
- Background: `#fae100`
- Text: `#000000`
- Border: 2px solid `#000000`
- Radius: 16px
- Padding: 7px 13px
- Font: 13px / 700 / Pretendard
- Use: Softer accent CTA on a promo surface — bordered yellow pill, used rarely

**Dark Pill (Bordered)**
- Background: `#111111`
- Text: `#ffffff`
- Border: 2px solid `#ffffff`
- Radius: 16px
- Padding: 7px 8px
- Font: 13px / 700 / Pretendard
- Use: Dark CTA paired with the yellow Accent Pill

**Nav Pill**
- Background: `#ffffff`
- Text: `#000000`
- Border: none
- Radius: 999px
- Padding: 3px 14px
- Font: 16px / 700 / Gowun Dodum
- Use: Top-nav active item — full-pill rounded, Gowun Dodum display weight

**Secondary (Outline)**
- Background: transparent
- Text: `#333333`
- Border: 1px solid `#E5E5E5`
- Radius: 12px
- Padding: 12px 20px
- Font: 16px / 600 / Pretendard
- Use: Secondary action (예: `다음에`, `더 보기`)

**Footer Link Pill**
- Background: `#eeeeee`
- Text: `#000000`
- Border: none
- Radius: 24px
- Padding: 10px 20px
- Font: 12px / 400 / Pretendard
- Use: Footer link pill (parent-facing pages)

**Danger**
- Background: `#E02000`
- Text: `#ffffff`
- Border: none
- Radius: 12px
- Padding: 12px 20px
- Font: 16px / 600 / Pretendard
- Use: Destructive actions (예: `삭제`) — plain, never scolding

### Inputs

**Default**
- Background: `#ffffff`
- Text: `#222222`
- Border: 1px solid `#E5E5E5`
- Radius: 12px
- Padding: 12px 16px
- Font: 16px / 400 / Pretendard
- Placeholder: `#BBBBBB`
- Focus: border changes to `#333333`
- Use: Form fields (parent setup, profile edit)

**Dialogue Input**
- Background: `#F0F0F0`
- Text: `#222222`
- Border: none
- Radius: 20px
- Padding: 10px 16px
- Font: 16px / 400 / Pretendard
- Placeholder: `#BBBBBB`
- Use: Composer at the bottom of the buddy conversation

**Search**
- Background: `#F0F0F0`
- Text: `#222222`
- Border: none
- Radius: 20px
- Padding: 10px 16px 10px 40px
- Font: 14px / 400 / Pretendard
- Placeholder: `#999999`
- Use: Search bar — left-icon at `#999999`

### Cards

**Standard**
- Background: `#ffffff`
- Border: none
- Radius: 12px
- Padding: 16px
- Shadow: `0px 1px 3px rgba(0,0,0,0.04)`
- Use: Most surfaces — Pip is intentionally flat, shadows are barely-there

**Bordered**
- Background: `#ffffff`
- Border: 1px solid `#E5E5E5`
- Radius: 12px
- Padding: 16px
- Shadow: none
- Use: Inline cards on content surfaces where shadow would clash

**Child Message (Dialogue Bubble)**
- Background: `#FEE500`
- Text: `#333333`
- Border: none
- Radius: 18px 4px 18px 18px
- Padding: 8px 12px
- Font: 14px / 400 / Pretendard
- Use: The child's own words (right-aligned) — asymmetric radius

**Buddy Message (Dialogue Bubble)**
- Background: `#ffffff`
- Text: `#333333`
- Border: 1px solid `#E5E5E5`
- Radius: 4px 18px 18px 18px
- Padding: 8px 12px
- Font: 14px / 400 / Pretendard
- Use: Pip speaking (left-aligned)

**System Message (Dialogue Bubble)**
- Background: `#F0F0F0`
- Text: `#999999`
- Border: none
- Radius: 9999px
- Padding: 4px 12px
- Font: 12px / 400 / Pretendard
- Use: Quiet system notice in the conversation ("오늘도 왔네")

### Badges

**Notification Dot**
- Background: `#E02000`
- Text: `#ffffff`
- Border: none
- Radius: 9999px
- Padding: 2px 6px
- Font: 11px / 700 / Pretendard
- Use: Notification/unread count on tab or list (caps to "99+" past 99)

**Tag (Default)**
- Background: `#F0F0F0`
- Text: `#666666`
- Border: none
- Radius: 4px
- Padding: 2px 6px
- Font: 11px / 500 / Pretendard
- Use: Generic metadata tag (channel/category)

### Tabs

**Top Tab**
- Background: `#ffffff`
- Text: `#999999`
- Border: 1px solid `#E5E5E5`
- Active: `#333333` text + 2px solid `#333333` bottom border
- Padding: 12px 16px
- Font: 14px / 600 / Pretendard
- Use: Tab bar — 4 equal tabs, 44px height

### List items

**List Item**
- Text: `#222222`
- Use: List row — avatar 48px rounded square (12px radius — soft rounded squares, not circles), name 16px weight 500 `#222222`, status 14px weight 400 `#808080` single-line ellipsis. Row height 64px, horizontal padding 16px.

---

<!-- Conversion note: all component visual tokens (colors, radii, padding, type specs) are inherited byte-for-byte from the reference design system (Kakao, harvested 2026-05-08) — they are a verified, production-proven base. Only meta, naming, and brand voice were rewritten for Pip per docs/brandvoice.md. The dual-yellow split (`#FEE500` primary / `#FAE100` accent) and the warm-near-black base are kept; their *names and rationale* are reframed for Pip, the values are not changed. -->
**Brand-converted:** 2026-06-12 (Pip) · **Visual tokens from:** Kakao reference DS (2026-05-08)

## 5. Layout Principles

### Spacing System
- Base unit: 8px
- Scale: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px
- Horizontal screen padding: 16px
- Dialogue message gap (same speaker): 4px, (different speaker): 16px
- List item vertical padding: 12px

### Grid & Container
- Mobile: full-width, 16px horizontal padding
- Dialogue messages: left-aligned (buddy) or right-aligned (child) with 16px margins
- Lists: single-column, full-width items
- Grid menu: 3-4 column icon grid

### Whitespace Philosophy
- **Dialogue-optimized**: Bubbles are compact but well-separated between speakers — clear, calm attribution of who is saying what.
- **List efficiency**: Lists prioritize a scannable 64px row — avatar + name + status — without crowding.
- **Flat layering**: Instead of shadows, Pip uses background color shifts (`#ffffff` → `#F0F0F0` → `#E5E5E5`) for visual hierarchy. Lightweight and visually quiet — gentle on an anxious reader.

### Border Radius Scale
- Standard (12px): Buttons, cards, avatars (rounded square), inputs
- Rounded (20px): Search bars, rounded containers
- Pill (9999px): System message bubbles, notification badges
- Dialogue bubble: asymmetric corner radius

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat (Level 0) | No shadow | Primary — most elements. Dialogue bubbles, list items, cards |
| Minimal (Level 1) | `0px 1px 3px rgba(0,0,0,0.04)` | Rare — floating action button, keyboard toolbar |
| Subtle (Level 2) | `0px 2px 6px rgba(0,0,0,0.08)` | Popovers, dropdown menus |
| Elevated (Level 3) | `0px 4px 12px rgba(0,0,0,0.12)` | Bottom sheets, modal dialogs |

**Shadow Philosophy**: Pip is intentionally one of the flattest design systems. Depth is communicated almost entirely through background color differentiation and border lines, not shadow elevation. This is a calm-by-design choice: heavy elevation and floating cards add visual noise, and a companion for an anxious child should feel like a clean, quiet sheet of paper, not a busy dashboard.

## 7. Do's and Don'ts

### Do
- Use Pip Yellow (`#FEE500`) as the single brand accent — and keep it sparse so it stays meaningful
- Use Pretendard for everyday UI; reserve Gowun Dodum for the buddy's warmest display moments
- Use 12px border-radius as the standard for most interactive elements — soft, never sharp
- Keep the interface flat -- rely on background color, not shadows, for depth
- Use yellow bubbles for the child's words, white for the buddy's -- the defining dialogue pattern
- Use rounded squares (12px radius) for avatars

### Don't
- Don't over-use the yellow accent -- one sparse accent per view keeps it warm, not loud
- Don't use heavy shadows -- Pip is one of the flattest design systems
- Don't use yellow for text on white backgrounds -- contrast ratio is insufficient
- Don't use pure black (`#000000`) for text -- use `#222222` or `#333333` for warmth
- Don't make the buddy's voice feel "designed" -- keep everyday text in neutral Pretendard
- Don't use rounded circles for avatars -- use 12px rounded squares
- Don't add gradient or 3D effects to brand elements -- strictly prohibited

## 8. Responsive Behavior

### Breakpoints
| Name | Width | Key Changes |
|------|-------|-------------|
| Mobile (Primary) | <480px | Full design fidelity, native mobile layout |
| Tablet | 480-768px | Side panel for list + detail |
| Desktop | >768px | Fixed sidebar + conversation panel + optional right panel |

### Touch Targets
- Dialogue bubble: entire bubble tappable for context menu
- List items: 64px row height, full-width tappable
- Tab bar items: 56px height, evenly distributed
- Send button: 36px minimum, right side of input bar

### Collapsing Strategy
- Desktop: multi-column (list | conversation | info panel)
- Tablet: 2-column (list | conversation)
- Mobile: single screen with navigation between views
- Dialogue input: always bottom-fixed with safe area handling

### Image Behavior
- Inline photos: grid layout (1/2/3+ images), 8px rounded corners
- Avatars: 48px in lists, 80-100px in profile view, rounded square (12px)
- Buddy illustrations/stickers: centered in bubble area, 120-200px display

## 9. Agent Prompt Guide

### Quick Color Reference
- Primary CTA: Pip Yellow (`#FEE500`)
- CTA Text: Near Black (`#333333`) -- NOT white on yellow
- Background: Pure White (`#ffffff`)
- Background Fill: Light Gray (`#F0F0F0`)
- Heading text: Dark (`#222222`)
- Body text: Charcoal (`#333333`)
- Secondary text: Gray (`#666666`)
- Caption text: Muted (`#999999`)
- Placeholder: Light (`#BBBBBB`)
- Border: Soft Gray (`#E5E5E5`)
- Child Bubble: Pip Yellow (`#FEE500`)
- Buddy Bubble: White (`#ffffff`)
- Link: Blue (`#2196F3`)
- Error: Red (`#E02000`)

### Example Component Prompts
- "Create a Pip dialogue screen: white bg. Child's words: right-aligned #FEE500 bubbles, #333333 text 16px, timestamp below #999999 12px. Buddy (Pip): left-aligned, 36px rounded-square avatar, white bubble with #E5E5E5 border. Buddy line: '딱 5분만 같이 해볼까?'"
- "Build a primary CTA button: #FEE500 bg, 12px radius, #000000 text 16px/600. Label: '같이 해볼까?'. Full-width, 16px margin. Keep it the only yellow element on the screen."
- "Design an empty state: white bg, centered. Gowun Dodum heading #222222 '오늘 뭐부터 해볼까?', body 14px #666666 '아주 작은 거 하나면 돼.', plus one #FEE500 text link. No illustration clutter — calm and quiet."
- "Create a tab bar: white bg, 44px height, 4 tabs. Active: #333333 text (14px weight 600) + 2px bottom border. Inactive: #999999 text."
- "Design a dialogue input bar: #F0F0F0 bg, 20px radius, 40px height. Left: plus button 36px #999999. Right: send button #FEE500 bg 36px circle. Text input #222222, placeholder #BBBBBB '여기 적어줘'. Bottom-fixed with safe area."

### Iteration Guide
1. Pretendard for ALL functional UI -- Gowun Dodum for the buddy's warmest brand moments only
2. Primary yellow is `#FEE500` -- text ON yellow is `#333333` (never white)
3. Dialogue bubbles are the visual DNA: yellow = child, white = buddy, pill = system
4. 12px is THE border-radius -- buttons, cards, avatars, all 12px
5. Flat design: no shadows on dialogue bubbles, minimal elsewhere, depth via background color
6. Gray hierarchy: #222222 → #333333 → #666666 → #808080 → #999999 → #BBBBBB
7. Keep the yellow accent sparse -- one warm accent per view, never competing

## 10. Voice & Tone

Pip's voice is **곁에 딱 붙어 앉은, 조용히 명랑한 단짝 (a quietly bright buddy sitting right beside you)** — the language of a friend who starts the task *with* you, never a coach who pushes you toward it. Pip is not a teacher, guide, or motivator; it is the friend who shows up in the overwhelming first moment and says *"딱 5분만 같이 해볼까?"*. It never points out what went wrong, celebrates concretely when something gets done, and always speaks in "우리" and "같이." The child is addressed in warm 반말; parents in gentle 존댓말 — same warmth, no analysis or labels. The two dials that move with context are **Enthusiastic** (normally restrained, raised at the moment of success) and **Subtle** (softened further wherever there is a risk of pushing).

| Context | Tone |
|---|---|
| 온보딩 / 첫 화면 | 곁에 있음을 먼저, 낯가림 없이 단짝처럼 ("안녕, 나는 Pip이야. 오늘부터 같이 가자.") |
| 빈 상태 (Empty) | 부담 최소화, 아주 작은 한 발만 권함 ("오늘 뭐부터 해볼까? 아주 작은 거 하나면 돼.") |
| 상태 파악 대화 | 다정하게 묻고 기다림, 판단·라벨 금지 ("지금 기분 어때? 천천히 말해줘. 내가 여기 있어.") |
| 성공 / 완료 피드백 | Enthusiastic ↑, 구체적으로 + "같이"의 언어 ("와, 5분 같이 했네! 나 조금 자란 것 같아 🌱 우리 또 해볼까?") |
| 중단 / 미완료 | 못한 걸 언급하지 않고 곁에 남음 ("괜찮아. 나 여기 있을게. 하고 싶을 때 같이 하자.") |
| 에러 / 안내 | 담담하고 친절하게, 미안함·과장 없이 ("어, 뭔가 잘 안 됐나 봐. 잠깐 다시 해볼까?") |
| 푸시 알림 | 최소한으로, 재촉 대신 부르는 느낌만 ("기다리고 있었어. 오늘 잠깐 같이 할래?") |
| 랜딩 / 소개 (부모) | 따뜻한 약속의 언어, 부모도 안심하게 ("막막한 순간, 딱 5분을 같이 시작하는 친구.") |

**Voice samples** <!-- illustrative: 신규 서비스 기획 카피, 라이브 검증 전 -->
- 온보딩: *"안녕, 나는 Pip이야. 오늘부터 같이 가자."*
- 빈 상태: *"오늘 뭐부터 해볼까? 아주 작은 거 하나면 돼."*
- 성공: *"와, 5분 같이 했네! 나 조금 자란 것 같아 🌱 우리 또 해볼까?"*
- 중단: *"괜찮아. 나 여기 있을게. 하고 싶을 때 같이 하자."*
- 푸시: *"기다리고 있었어. 오늘 잠깐 같이 할래?"*

**Forbidden phrases.** Diagnosis / labels — *"산만하다"*, *"집중력이 부족해"*, *"~한 편이네"* (**1순위 금지선**: Pip은 아이를 규정하지 않는다). Commands / urging — *"집중해"*, *"빨리"*, *"그만하고"*, 명령형 *"~해"*. Naming the failure even gently — *"오늘은 ~가 어려웠나 보네"*. Task / game framing — *"미션 클리어"*, *"레벨업"*, *"배지"*, *"포인트 획득"*, *"랭킹"*. Therapy framing — *"감정 조절"*, *"진정 활동"*, *"훈련"*. Empty hype — *"최고최고"*, *"너무너무"*, *"완전 대박"*. Guilt / pressure — *"약속했잖아"*, *"기록 끊겨요"*, *"지금 안 하면 사라져요"*. Comparison — *"다른 친구들은"*, *"어제는 잘했는데"*.

**Emoji.** Allowed sparingly — only in celebration / being-beside-you moments, **at most one per line** (🌱 ✨). Never in functional UI chrome (buttons, status, errors); use Phosphor icons there instead.

## 11. Principles

1. **Beside, not above.** Pip sits next to the child, never instructs from above. *UI implication:* microcopy is 반말 청유형 ("같이 해볼까"), short, one idea per line; the buddy's presence is felt on every screen.
2. **The first step is tiny.** The product exists to make *starting* painless. *UI implication:* every entry point offers one very small action ("딱 5분만", "작은 거 하나") — never a long checklist up front.
3. **Never name the failure.** Pip does not point out what wasn't done. *UI implication:* incomplete/abandoned states stay warm and present ("괜찮아, 여기 있을게") — no streak-broken guilt, no scolding red error.
4. **Reward is relationship, not score.** Progress is told as the buddy growing alongside the child. *UI implication:* no points/badges/levels/rankings; growth reads as "나 조금 자란 것 같아 🌱".
5. **Quietly bright, calm by default.** Warm but never loud — gentle on an anxious child. *UI implication:* one sparse yellow accent per view, flat surfaces, restrained motion, at most one "!" and one emoji per line.
6. **Korean text first.** UI text is Hangul-first; font metrics (line-height, letter-spacing) are tuned for Hangul. *UI implication:* write Korean copy natively rather than translating English; center-align only when the Korean string is short.

## 12. States

| State | Treatment |
|---|---|
| **Empty (첫 화면 / 할 일 없음)** | 16px Pretendard `#222222` "오늘 뭐부터 해볼까?" + 14px `#666666` "아주 작은 거 하나면 돼." + Pip Yellow 텍스트 링크 1개. 부담 주는 일러스트 없이 조용하게 |
| **Empty (대화 없음)** | 시스템 메시지 톤. "여기서 같이 시작할 거야" 14px `#999999`. 재촉 없음 — 첫 한 걸음을 떼면 자연히 채워지므로 |
| **Loading (새로고침)** | Pull-to-refresh 시 Pip Yellow dot 3개 progressive loader. Native iOS/Android 인디케이터 그대로 |
| **Loading (이미지)** | `#F0F0F0` skeleton 박스, 8px radius (이미지 grid radius와 일치). 시머 없음 |
| **Error (네트워크)** | Toast 상단, `#E02000` 배경 white text, "어, 뭔가 잘 안 됐나 봐. 잠깐 다시 해볼까?" 자동 dismiss 4s — 미안함·과장 없이 담담하게 |
| **Error (저장 실패)** | 해당 항목 옆 빨간 ! 아이콘 + 길게 누르면 "다시 하기 / 지우기" 메뉴. 못한 걸 탓하지 않음 |
| **Success (작은 완료)** | 인라인 확인 — 가벼운 버블/토스트로 "와, 5분 같이 했네!" 짧게. 과한 축하 금지 |
| **Success (함께 해냄 · 성장)** | 별도 모달 — Pip 일러스트가 조금 자란 모습, "나 조금 자란 것 같아 🌱" + "우리 또 해볼까?" CTA. 0.6초 gentle scale 애니메이션. 점수·배지 없음 |
| **Skeleton (목록)** | 64px row 그대로 사용, 텍스트 영역만 `#F0F0F0` 박스. 아바타 자리도 동일한 12px rounded square skeleton |
| **Disabled** | 버튼 opacity 0.4, 배경·텍스트 색조 그대로 |
| **Loading (긴 작업)** | 진행률 % + "조금만 기다려줘" 라벨. Pip Yellow progress bar |

## 13. Motion & Easing

**Durations**:

| Token | Value | Use |
|---|---|---|
| `motion-instant` | 0ms | 토글 / 체크박스 즉시 |
| `motion-fast` | 150ms | 버튼 active 피드백, hover |
| `motion-standard` | 250ms | 모달 / 시트 enter / exit |
| `motion-message` | 300ms | 대화 버블 fade-in (버블 등장) |
| `motion-spring` | variable | pull-to-refresh, 성공 콜백 |

**Easings**:

| Token | Curve | Use |
|---|---|---|
| `ease-enter` | `cubic-bezier(0.2, 0.6, 0.25, 1)` | 메시지·시트 등장 |
| `ease-exit` | `cubic-bezier(0.4, 0.0, 1, 1)` | 모달 dismiss |
| `ease-spring` | spring (mass 1, stiffness 380) | 성공 confirm scale, 콜백 |

**Motion rules.**
1. 대화 버블은 **항상** spring scale (0.95 → 1.0)로 부드럽게 등장 — Pip 대화의 시그니처 모션. 단 과하지 않게, 차분한 등장
2. 노란 액센트에 색상 transition 사용 금지 — `#FEE500` 은 binary on/off, 중간색은 차분함과 일관성을 흐림
3. `prefers-reduced-motion: reduce` 시 모든 spring → 즉시 fade. 버블도 spring 제거하고 100ms fade-in (자극에 민감한 아이를 위한 기본 배려)
4. 토스트는 항상 상단(notch 아래) 등장 — 하단은 대화 input과 충돌

---

<!-- Conversion note: visual tokens (color values, type scale, spacing, radius, shadow, motion durations/easings) are inherited byte-for-byte from the reference design system (Kakao) — a verified, production-proven base, left untouched. Meta, naming, Voice & Tone, Principles, States copy, and Motion rationale were rewritten for Pip per docs/brandvoice.md. The Brand Narrative and Personas sections were removed (covered by brandvoice / PRD). The vivid `#FEE500` accent is kept by request and managed via a "sparse accent" discipline. Color decision: values unchanged; only names and rationale reframed. -->
**Brand-converted:** 2026-06-12 (Pip) · **Visual tokens from:** Kakao reference DS
**Voice status:** Voice samples are illustrative planning copy for a new service (not yet live-verified).


---

## Included Components

The following components are part of this design system:

- Button
- Input
- Table
- Card
- Badge
- Tabs
- Dialog


---

## Iconography & SVG Guidelines

### Icon Library

Pip uses **Phosphor** (`@phosphor-icons/react`) as its single icon library — the choice is recorded in frontmatter `runtime_deps.icons`. Phosphor's rounded line joins and six weights (thin → fill, plus duotone) match Pip's warm, friendly, quietly-bright personality better than a strictly geometric set. Use the **regular** weight by default for gentle warmth; reserve **fill** or **duotone** only for the rare accent moment.

Use this one library everywhere. Do not mix icon libraries within the same project.

### SVG Usage Rules

- All icons must be inline SVG components (not `<img>` tags) for color and size control.
- Icon size follows the type scale: 16px (inline), 20px (buttons), 24px (standalone).
- Icon color inherits from `currentColor` -- never hard-code fill/stroke colors.
- For custom/brand icons, export as SVG components with `currentColor` fills.
- Stroke width: 1.5px-2px for outline icons. Keep consistent across the project.

### Icon Sizing Scale

| Context | Size | Usage |
|---------|------|-------|
| Inline text | 16px (1rem) | Badges, labels, breadcrumbs |
| Button icon | 18px (1.125rem) | Icon buttons, CTA icons |
| Standalone | 24px (1.5rem) | Navigation, card icons |
| Feature | 32-48px | Hero sections, empty states |

### SVG Optimization

- Run all custom SVGs through SVGO before committing.
- Remove unnecessary attributes: `xmlns`, `xml:space`, editor metadata.
- Use `viewBox` instead of fixed `width`/`height` for scalability.


---

## Document Policies

### Emoji Policy

Functional UI chrome stays emoji-free; the buddy's warm copy may use emoji sparingly. This relaxes the reference's strict no-emoji rule to match Pip's brand voice (see §10 Voice & Tone).

- **Allowed, sparingly:** in the buddy's voice copy — celebration and being-beside-you moments only — at most **one emoji per line** (🌱 ✨). Growth is the canonical case ("나 조금 자란 것 같아 🌱").
- **Never in functional UI chrome:** buttons, status indicators, error/toast text, labels, navigation. Use Phosphor icons there instead — emojis render inconsistently and add noise.
- Status indicators: use colored dots or Phosphor icon components, not emoji.
- Section markers: use text prefixes ("DO:" / "DON'T:") or icons, not checkmark/cross emojis.

### Format Compliance

This document follows the Google Stitch DESIGN.md 9-section format:
1. Visual Theme & Atmosphere
2. Color Palette & Roles
3. Typography Rules
4. Component Stylings
5. Layout Principles
6. Depth & Elevation
7. Do's and Don'ts
8. Responsive Behavior
9. Agent Prompt Guide

Extended with:
- Voice & Tone (§10)
- Principles (§11)
- States (§12)
- Motion & Easing (§13)
- Iconography & SVG Guidelines
- Document Policies

The reference's Brand Narrative and Personas sections were removed during brand conversion — that material lives in docs/brandvoice.md and the PRD, not in the design system.

Total target length: 250-400 lines. Keep sections concise and actionable.
