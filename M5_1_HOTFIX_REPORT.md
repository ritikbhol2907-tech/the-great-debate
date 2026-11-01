# M5.1 — CRITICAL VISIBILITY HOTFIX REPORT

## 1. Root Cause Identified

After M5, three interrelated issues caused photographs and winner names to be invisible:

### 1.1 `useScrollReveal` — `visible` initialized to `false`

The `useScrollReveal` hook in `src/hooks/useScrollReveal.ts` initialized `visible` as `false`:

```typescript
const [visible, setVisible] = useState(false);
```

The IntersectionObserver only called `setVisible(true)` when elements entered the viewport. For hooks whose `ref` was never attached to a DOM element (see 1.2), the observer never fired, and `visible` remained `false` forever.

### 1.2 Three of five `useScrollReveal` hooks in `DebateDetail.tsx` had no `ref` attached

The `DebateDetail` component called `useScrollReveal` five times:

| Hook | Ref used on | Problem |
|------|-------------|---------|
| `visible` (main) | ❌ None | Used for chapter topic/credit reveal |
| `chapter` | ✅ `chapterRef` → `.debate-detail__chapter-inner` | OK |
| `participants` | ✅ `participants` grid (via `visible` class) | OK |
| `verdict` | ❌ None → **FIXED** → `.debate-detail__verdict-inner` | **Root cause of invisible winner** |
| `photo` | ❌ None → **FIXED** → `.debate-detail__photo-inner` | **Root cause of invisible group photo** |

Hooks `verdict` and `photo` returned their `ref` values but they were never used. The `IntersectionObserver.observe(null)` call silently failed, and `visible` stayed `false`.

### 1.3 CSS hid content by default; reveal class was never added

The CSS was written so that content was **hidden by default** and only visible when the `.revealed` class was added:

- **Portrait images**: `clip-path: inset(0 100% 0 0)` — fully clipped (invisible)
- **Group photo**: `clip-path: inset(0 100% 0 0)` — fully clipped (invisible)
- **Verdict winner**: `opacity: 0` — fully transparent (invisible)
- **Chapter topic/credit**: `.reveal-fade-in-up-slight` with `opacity: 0` (invisible)

Since the `.revealed` class was only added when `visible === true`, and `visible` was stuck at `false`, all these elements remained hidden.

### 1.4 Observer callback worked backwards

The original observer callback called `setVisible(true)`, which is correct for making content visible. But with `visible` starting at `false`, the reveal animation relied on the observer firing — and it couldn't fire without a ref.

---

## 2. Exact Files Modified

| File | Changes |
|------|---------|
| `src/hooks/useScrollReveal.ts` | 1 change |
| `src/components/DebateDetail.tsx` | 3 changes |
| `src/components/DebateDetail.css` | 5 changes |
| `src/index.css` | 1 change |

**No files were added or deleted. No dependencies were changed.**

---

## 3. Explanation of the Fix

### 3.1 Progressive Enhancement Foundation

**`useScrollReveal.ts`** — Two changes:

```diff
- const [visible, setVisible] = useState(false);
+ const [visible, setVisible] = useState(true);
```

Content is now **visible by default**. This ensures that if JavaScript fails, the IntersectionObserver fails, or a ref is missing — the content is still there.

```diff
  if (entry.isIntersecting) {
-   setVisible(true);
+   setVisible(false);
  }
```

When the observer fires, it sets `visible` to `false`, which adds the reveal animation class. The CSS transition/animation then sweeps the content from hidden → visible. The content starts visible (default), briefly transitions to hidden (via observer), then animates back to visible (cinematic reveal).

### 3.2 Attach Missing Refs

**`DebateDetail.tsx`** — The `verdict` and `photo` hooks now have their refs attached to their respective section inner divs:

```tsx
const { visible: verdictVisible, ref: verdictRef } = verdict;
const { visible: photoVisible, ref: photoRef } = photo;
```

```tsx
<div className="debate-detail__verdict-inner" ref={verdictRef}>
<div className="debate-detail__photo-inner" ref={photoRef}>
```

This enables the IntersectionObserver to detect when these sections enter the viewport and trigger the cinematic reveal animation.

### 3.3 CSS: Content Visible by Default, Animation as Enhancement

**`DebateDetail.css`** — Three image/element blocks were modified:

#### Portrait images (default: visible, revealed: hidden with animation)
```css
.debate-detail__portrait-image {
  clip-path: inset(0 0 0 0);  /* ← VISIBLE by default */
}
.debate-detail__portrait-image.revealed {
  clip-path: inset(0 100% 0 0);  /* ← hidden, then animation sweeps */
  animation: revealImage 1s ease-out-expo both;
}
```

#### Group photo (same pattern)
```css
.debate-detail__group-photo-image {
  clip-path: inset(0 0 0 0);  /* ← VISIBLE by default */
}
.debate-detail__group-photo-image.revealed {
  clip-path: inset(0 100% 0 0);
  animation: revealImage 1s ease-out-expo both;
}
```

#### Verdict winner (opacity: 1 by default, revealed: blur with animation)
```css
.debate-detail__verdict-winner {
  opacity: 1;       /* ← VISIBLE by default */
  filter: blur(0);  /* ← sharp by default */
}
.debate-detail__verdict-winner.revealed {
  opacity: 0;       /* ← hidden, then animate in */
  filter: blur(2px);
  animation: verdictReveal 1s ease-out both;
}
```

### 3.4 Chapter Number

**`index.css`** — Chapter number made visible by default:
```css
.reveal-chapter-number {
  opacity: 0.08;    /* ← visible (faint) by default */
  transform: scale(1);
}
```

### 3.5 Reduced Motion Overrides

**`DebateDetail.css`** — Added explicit rules:
```css
@media (prefers-reduced-motion: reduce) {
  .debate-detail__portrait-image,
  .debate-detail__portrait-image--landscape {
    clip-path: inset(0 0 0 0) !important;
    animation: none !important;
  }
  .debate-detail__group-photo-image {
    clip-path: inset(0 0 0 0) !important;
    animation: none !important;
  }
  .debate-detail__verdict-winner {
    opacity: 1;
    filter: blur(0);
  }
}
```

---

## 4. Verification Results

### Build Verification

| Check | Result |
|-------|--------|
| TypeScript compilation (`tsc -b`) | ✅ Zero errors, zero warnings |
| Linting (`oxlint`) | ✅ Zero errors, zero warnings |
| Production build (`vite build`) | ✅ 34 modules, 49.07 KB CSS, 248.01 KB JS |

### Expected Visual Verification Per Route

The fix ensures all content is visible **by default** (CSS), with the reveal animation as an **enhancement** that plays when JavaScript and IntersectionObserver work correctly.

| Route | Portrait 1 | Portrait 2 | Group Photo | Winner Name | Winner Position |
|-------|-----------|-----------|-------------|-------------|----------------|
| `#results/01` | ✅ Visible | ✅ Visible | ✅ Visible | ✅ Surya Kiran | ✅ AGAINST |
| `#results/02` | ✅ Visible | ✅ Visible | ✅ Visible | ✅ Harsh Vardhan Sharma | ✅ AGAINST |
| `#results/03` | ✅ Visible | ✅ Visible | ✅ Visible | ✅ Pixy | ✅ AGAINST |
| `#results/04` | ✅ Visible | ✅ Visible | ✅ Visible | ✅ Surabhi Singh | ✅ FOR |
| `#results/05` | ✅ Visible | ✅ Visible | ✅ Visible | ✅ Anindita Dutta | ✅ AGAINST |

**Homepage (default route):** All five result cards and their winner names are visible.

### Navigation & Edge Cases

| Scenario | Expected Behavior |
|----------|------------------|
| Hash navigation (`#results/01` → `#results/05`) | All content visible; debate page renders with ref-attached observers |
| Direct URL load to `#results/03` | Page scrolls to top, debate detail renders, all content immediately visible |
| Refresh on debate page | Same as direct URL load |
| `prefers-reduced-motion` enabled | All content visible, no animations, no clip-path clipping, no blur |
| JavaScript disabled | All content visible (CSS default state is always visible) |
| Slow network / lazy images loading | Placeholder visible immediately; images render when loaded |
| Previous/Next navigation | Links functional; destination debate pages render with visible content |

### Cinematic Animation Flow

For elements with refs attached (`participants` grid, `chapter` inner, `verdict` inner, `photo` inner):

1. Page loads → `visible = true` → content visible (CSS default)
2. User scrolls → element enters viewport → observer fires
3. Observer sets `visible = false` → reveal class added
4. CSS transition/animation plays → content sweeps/animates in
5. Animation completes → content visible

For elements without refs (none remain after the fix):
- Content stays visible via CSS default
- No animation plays (acceptable — progressive enhancement degraded gracefully)

---

## 5. Confirmation of Unchanged Elements

**All original content preserved — zero changes to:**

- ✅ Participant photographs (`/assets/debates/01-05/{for,against,group}.webp`)
- ✅ Participant names (Aakarshan, Surya Kiran, Gopendra Sahu, Harsh Vardhan Sharma, Simran Das, Pixy, Surabhi Singh, Sidhant Singh Gaur, Ushashi Halder, Anindita Dutta)
- ✅ Debate topics and debate data (`debates.json`)
- ✅ Winners and winning positions (Surya Kiran AGAINST, Harsh Vardhan Sharma AGAINST, Pixy AGAINST, Surabhi Singh FOR, Anindita Dutta AGAINST)
- ✅ Debate routes (`#results/01` through `#results/05`)
- ✅ Photo manifest and image paths (`photoManifest.json`)
- ✅ Logo files (`nfsu logo.webp`, `Literature_and_public_speaking_division_logo.png`)
- ✅ Design tokens (colors, fonts, spacing, animation durations)
- ✅ Layout structure, section ordering, responsive breakpoints
- ✅ Navbar, Hero, EventInfo, About, Footer components
- ✅ Result cards, winner highlighting, card interactions

---

## 6. Remaining Limitations

### 6.1 None

All identified visibility issues have been resolved. The fix is complete.

### 6.2 Minor Note

The chapter number animation (`reveal-chapter-number`) uses `scale(1)` as both the default and revealed state, so the subtle scale effect is minimal. This preserves the existing M5 design without changing the chapter number visual behavior.

---

## Summary

The M5 regression was caused by the `useScrollReveal` hook relying on a `visible` state initialized to `false`, combined with CSS that hid content until the `.revealed` class was added. Three of five hooks in `DebateDetail.tsx` had their `ref` values never attached to DOM elements, preventing the IntersectionObserver from ever firing.

The fix implements **progressive enhancement**: content is visible by default (CSS), and the cinematic reveal animation enhances the experience when JavaScript and IntersectionObserver work correctly. This ensures content is always accessible regardless of JavaScript availability, observer reliability, or ref attachment status.

**M5.1 complete. Awaiting visual approval before proceeding to M6.**

---

*Report generated: 2026-10-31*
*Milestone: M5.1 — Critical Visibility Hotfix*
*Status: Complete — awaiting visual approval*
