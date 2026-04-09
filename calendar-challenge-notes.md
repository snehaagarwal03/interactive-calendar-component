# Frontend Engineering Challenge: Interactive Calendar Component
## Full Brief Summary & Build Instructions

---

## 📋 What the Challenge Actually Wants

### Layout
- **NOT** a floating/hanging calendar widget in the center of the screen
- A **full web app layout** that *feels* like a wall calendar aesthetically
- The reference image in the PDF is just a **mood board / inspiration**, not a literal layout spec

### Desktop Layout
```
┌─────────────────────┬──────────────────────────────┐
│                     │   ◄  APRIL 2026  ►           │
│   Month Hero Image  │   M  T  W  T  F  S  S        │
│   (thematic photo)  │   ...calendar grid...         │
│                     ├──────────────────────────────┤
│                     │   📝 Notes                   │
│                     │   [text area for the month]  │
└─────────────────────┴──────────────────────────────┘
```
- Image takes left ~40–50% (tall, full height) OR full width at top
- Calendar grid + notes side-by-side on the right (or below the image)
- Both interpretations are valid per the spec

### Mobile Layout
- Everything stacks vertically: **Image → Calendar Grid → Notes**
- Must be fully touch-friendly

---

## 🗓️ Scope of the Calendar

- **All 12 months** with prev/next navigation — NOT just January
- The January in the reference is just an example screenshot
- The spec says "current month's grid" — it should always show the active month
- Page flip / slide animation between months = the creative extra they're hinting at

---

## 🧠 What "Initial Component" Means

Just awkward wording. It means: **from the very start, make it look like a wall calendar.** Don't build a plain date picker and style it later. Begin with the aesthetic baked in. It's not a technical React term.

---

## ✨ What "Creative Liberty" Actually Means

It's **both** developer-skill and aesthetic-skill combined:

### Developer-Creative
- Smooth **page-flip or slide animation** when switching months (Framer Motion spring physics)
- Smart **date range selection** logic (can't select end before start, highlights span)
- Notes that **persist via localStorage**
- Month-based **color theming** (warmer for summer, cooler for winter)
- Keyboard navigation support

### Aesthetic-Creative
- **Thematic hero image per month** (snowy mountain for Jan, cherry blossoms for Apr, etc.)
- Subtle **shadows** making the card feel physically mounted on a wall
- Weekend dates **styled differently** (the reference shows SAT/SUN in blue)
- **Spiral binding visual** at the top (like the reference image)
- Paper texture overlay for tactile feel

---

## 🛠️ Tech Stack

| Need | Tool | Why |
|---|---|---|
| Base framework | React + Vite | Fast setup, component-focused |
| Styling | Tailwind CSS | Responsive layout quickly |
| 3D page flip + physics | **Framer Motion** | Spring physics, React-native, manageable |
| 3D depth / wall effect | CSS `perspective` + `preserve-3d` | No extra dependency needed |
| Paper texture | SVG `feTurbulence` filter | Zero dependency, inline |
| Spiral ring | Pure SVG | Full control, lightweight |
| Date math | **`date-fns`** | Lightweight, tree-shakeable |
| Notes persistence | `localStorage` + custom hook | No library needed |
| Hero images | Unsplash Source API | Free, keyword-parameterized |
| Month theming | Plain JS object map | 12 color palettes, zero dep |

---

## 📦 Library Deep Dive

### 3D Page Flip — 3 Options (pick one)

**Option 1: CSS 3D Transforms only**
- `transform-style: preserve-3d`, `perspective`, `rotateY()`
- No physics — uniform flip speed, no gravity pull
- Good enough, zero dependencies

**Option 2: Framer Motion ✅ (Recommended)**
- `useMotionValue`, `useSpring`, `useTransform`
- Spring config (stiffness, damping, mass) gives physics-like gravity feel
- Animate `rotateY` from 0 → -180 with spring easing
- Best risk/reward ratio for this challenge

**Option 3: React Three Fiber (Three.js)**
- Real 3D geometry, realistic paper curl, lighting
- Impressive but ~300KB bundle increase and steep learning curve
- Only use if you're already comfortable with R3F

### Paper Texture
- SVG `feTurbulence` filter inline — no external image, no library
- Or semi-transparent PNG overlay with `mix-blend-mode: multiply`

### Spiral Ring
- Pure SVG — row of `<circle>` elements with metallic gradient
- Wire = thin `<rect>` behind the circles
- Under 30 lines of SVG total

### Hero Images
```
https://source.unsplash.com/800x600/?january,winter
https://source.unsplash.com/800x600/?april,spring
```
Free, no auth, keyword-parameterized. Or hardcode 12 Unsplash photo IDs for reliability.

---

## ⚠️ What NOT to Use

| Library | Reason to Avoid |
|---|---|
| `react-calendar` / `react-datepicker` | They're evaluating your grid-building ability — don't use pre-built calendars |
| Three.js / R3F | Overkill unless already comfortable; bad risk/reward under time pressure |
| GSAP | Overkill; commercial license issues |
| `moment.js` | Too heavy; use `date-fns` instead |
| Any backend / database | Explicitly out of scope — use `localStorage` |

---

## 📁 Core Features Checklist

- [ ] Wall calendar aesthetic (hero image prominent)
- [ ] All 12 months with prev/next navigation
- [ ] Date range selector — start date, end date, days in-between highlighted with distinct visual states
- [ ] Notes section — per month, persisted via localStorage
- [ ] Responsive — desktop side-by-side, mobile stacked
- [ ] Page flip / slide animation between months
- [ ] Spiral ring at top (SVG)
- [ ] Paper texture overlay
- [ ] Thematic hero image per month (Unsplash)
- [ ] Month-based color theming
- [ ] Weekend dates styled differently
- [ ] README.md explaining choices + how to run locally
- [ ] Screen recording / Loom demo (required)
- [ ] Deployed link on Vercel/Netlify (optional but recommended)

---

## 🚀 Submission Requirements

1. **Public GitHub repo** with `README.md` (setup instructions + design decisions)
2. **Video demo** (Loom/YouTube) — show date range selection, notes feature, responsive behavior *(Required)*
3. **Live deployed link** — Vercel or Netlify *(Optional but recommended)*

### Evaluation Criteria (in order of importance)
1. Code quality and component architecture
2. CSS / styling implementation
3. State management
4. UX/UI attention to detail
5. Responsive design handling

---

## 💡 Mental Model

Think **Notion-meets-physical-calendar**:
- **Hero image** = emotional hook, sets the month's mood
- **Calendar grid** = utility
- **Notes section** = personal touch
- **Physics flip animation** = the wow moment that makes your submission stand out
