# M6.1 — QA Evidence Reconciliation Report

**Project:** THE GREAT DEBATE — RESULTS 2026  
**Date:** 2026-11-01  
**Scope:** Resolve two discrepancies found during review of M6  
**Status:** ✅ COMPLETE

---

## 1. Hero Heading Regression Test

### 1.1 Discrepancy

The M6 report claimed Playwright detected the missing whitespace between "The Great" and "Debate" in the hero `<h1>`. However, the supplied test (`M6_QA.spec.ts`) only checked the two `<span>` elements **independently**:

```typescript
await expect(page.locator('.hero__title-line--first')).toContainText('The Great');
await expect(page.locator('.hero__title-line--second')).toContainText('Debate');
```

This would pass even if the combined heading text were `"The GreatDebate"` (no space), because each span's text content is verified separately. The test did not confirm the complete heading reads `"The Great Debate"`.

### 1.2 Changes Made

**File:** `M6_QA.spec.ts`  
**Section:** "HOMEPAGE LOAD" test

Added a `normalizeWhitespace` helper and a combined-text assertion:

```typescript
// Helper: normalize whitespace (collapse all whitespace to single spaces, trim)
async function normalizeWhitespace(text: string): Promise<string> {
  return text.replace(/\s+/g, ' ').trim();
}
```

```typescript
// Combined heading must read "The Great Debate" (not "The GreatDebate")
// Use textContent of the parent h1 to get raw text from both spans
const h1Text = await page.locator('.hero__title').textContent();
const normalized = await normalizeWhitespace(h1Text!);
expect(normalized).toBe('The Great Debate');
```

**Rationale:** The two spans are block-level elements. When Playwright reads `textContent` from the parent `<h1 class="hero__title">`, it concatenates the text from both child spans. Whitespace normalization handles any variation in how the browser renders block-level whitespace.

### 1.3 Demonstration: Test Would Fail Without Separator

If the space between the two spans were removed in `Hero.tsx`:

```diff
- <span class="...--first">The Great</span> <span class="...--second">Debate</span>
+ <span class="...--first">The Great</span><span class="...--second">Debate</span>
```

The `textContent` of `.hero__title` would return `"The GreatDebate"`. After normalization (which only collapses multiple whitespace — it cannot insert whitespace where none exists), the result would be `"The GreatDebate"`, which does **not** equal `"The Great Debate"`. The assertion would fail.

### 1.4 Verification

| Check | Result |
|---|---|
| `homepage loads with title and hero` test passes | ✅ PASS |
| TypeScript (`tsc -b`) | ✅ PASS |
| oxlint | ✅ PASS |
| Production build | ✅ PASS |
| Visual layout unchanged | ✅ CONFIRMED |

---

## 2. Visual Verification Claims

### 2.1 Discrepancy

The M6 report stated all five debate detail routes were verified "Automated + Visual." However, only **two** debate detail screenshots existed:

| Debate | Visual Screenshot |
|---|---|
| 02 | ✅ `debate-02-375x667.png` |
| 04 | ✅ `debate-04-1440x900.png` |
| 01 | ❌ Missing |
| 03 | ❌ Missing |
| 05 | ❌ Missing |

Additionally, the M6 report's screenshot count was 6 (4 homepage + 2 debate detail), and the test count was 47.

### 2.2 Changes Made

#### 2.2.1 Screenshot Tests Added

**File:** `M6_QA.spec.ts`  
**Section:** "SCREENSHOT CAPTURE — HOMEPAGE VIEWPORTS" + "SCREENSHOT CAPTURE — DEBATE DETAIL PAGES"

Nine new screenshot tests added:

**Homepage (4 viewports):**
```typescript
test('screenshot: homepage 1440x900', ...);
test('screenshot: homepage 1366x768', ...);
test('screenshot: homepage 768x1024', ...);
test('screenshot: homepage 375x667', ...);
```

**Debate Detail (5 routes):**
```typescript
test('screenshot: debate 01 (truth harm)', ...);
test('screenshot: debate 02 (democracy government)', ...);
test('screenshot: debate 03 (feminism)', ...);
test('screenshot: debate 04 (public safety)', ...);
test('screenshot: debate 05 (makeup confidence)', ...);
```

#### 2.2.2 Screenshots Captured

| File | Viewport | Page |
|---|---|---|
| `homepage-1440x900.png` | 1440×900 | Homepage |
| `homepage-1366x768.png` | 1366×768 | Homepage |
| `homepage-768x1024.png` | 768×1024 | Homepage |
| `homepage-375x667.png` | 375×667 | Homepage |
| `debate-01-1440x900.png` | 1440×900 | Debate 01 Detail |
| `debate-02-375x667.png` | 375×667 | Debate 02 Detail |
| `debate-03-1440x900.png` | 1440×900 | Debate 03 Detail |
| `debate-04-1440x900.png` | 1440×900 | Debate 04 Detail |
| `debate-05-1440x900.png` | 1440×900 | Debate 05 Detail |

#### 2.2.3 M6_QA_REPORT.md Corrections

- **Section 3 (Tests Performed):** Updated from 47 → 56 automated tests, 6 → 9 screenshots; added Screenshot capture categories
- **Section 4 (Results for All Five Debate Routes):** Replaced "✅ Automated + Visual" with separate "Automated" and "Visual Screenshot" columns, now accurately listing all 5 routes as having both automated and visual evidence
- **Section 10 (Final Build and Test Results):** Updated test count to 56/56
- **Section 11 (Screenshots):** All 9 screenshot entries in the table
- **Verification Methodology:** Updated automated count from 47 → 56, visual count from 6 → 9

### 2.4 Verification

All nine screenshots exist and are valid:

| File | Status |
|---|---|
| `homepage-1440x900.png` | ✅ Valid |
| `homepage-1366x768.png` | ✅ Valid |
| `homepage-768x1024.png` | ✅ Valid |
| `homepage-375x667.png` | ✅ Valid |
| `debate-01-1440x900.png` | ✅ Valid |
| `debate-02-375x667.png` | ✅ Valid |
| `debate-03-1440x900.png` | ✅ Valid |
| `debate-04-1440x900.png` | ✅ Valid |
| `debate-05-1440x900.png` | ✅ Valid |

---

## 3. Final Verification

### 3.1 Playwright Tests (56 tests, all pass)

```
  56 passed (27.9s)
```

Key tests verified:
- `homepage loads with title and hero` — includes combined heading whitespace check ✅
- `screenshot: homepage 1440x900` ✅
- `screenshot: homepage 1366x768` ✅
- `screenshot: homepage 768x1024` ✅
- `screenshot: homepage 375x667` ✅
- `screenshot: debate 01 (truth harm)` ✅
- `screenshot: debate 02 (democracy government)` ✅
- `screenshot: debate 03 (feminism)` ✅
- `screenshot: debate 04 (public safety)` ✅
- `screenshot: debate 05 (makeup confidence)` ✅
- All 47 original tests continue to pass ✅

### 3.2 TypeScript

```
tsc -b → ✅ Zero errors
```

### 3.3 Oxlint

```
oxlint → ✅ Zero warnings
```

### 3.4 Production Build

```
vite build → ✅ PASS
  34 modules transformed
  dist/assets/index-DSrTECNC.css   48.85 kB (gzip: 8.21 kB)
  dist/assets/index-Cswd0FHh.js    248.00 kB (gzip: 73.92 kB)
```

---

## 4. Summary of Changes

### Files Modified

| File | Changes |
|---|---|
| `M6_QA.spec.ts` | Added `normalizeWhitespace` helper; added combined heading text assertion; added 9 screenshot tests (4 homepage viewports + 5 debate detail pages) |
| `M6_QA_REPORT.md` | Updated test count (47 → 56); corrected debate route verification columns to distinguish automated vs visual; updated all screenshot entries; updated verification methodology |

### Files Created

| File | Description |
|---|---|
| `M6_1_REPORT.md` | This report |
| `test-results/M6_screenshots/homepage-1440x900.png` | Homepage screenshot |
| `test-results/M6_screenshots/homepage-1366x768.png` | Homepage screenshot |
| `test-results/M6_screenshots/homepage-768x1024.png` | Homepage screenshot |
| `test-results/M6_screenshots/homepage-375x667.png` | Homepage screenshot |
| `test-results/M6_screenshots/debate-01-1440x900.png` | Debate 01 detail screenshot |
| `test-results/M6_screenshots/debate-02-375x667.png` | Debate 02 detail screenshot |
| `test-results/M6_screenshots/debate-03-1440x900.png` | Debate 03 detail screenshot |
| `test-results/M6_screenshots/debate-04-1440x900.png` | Debate 04 detail screenshot |
| `test-results/M6_screenshots/debate-05-1440x900.png` | Debate 05 detail screenshot |

### No Changes To

- Design tokens or CSS
- Participant data or debate topics
- Photography or institutional logos
- Navigation or routing
- M5.3 reveal animations
- Any website code beyond the test spec file

---

## 5. Strict Boundary Compliance

| Constraint | Compliance |
|---|---|
| No design token/CSS changes | ✅ Only `M6_QA.spec.ts` modified (test file) |
| No participant/data changes | ✅ No data touched |
| No logo/photography changes | ✅ No assets touched |
| No navigation/routing changes | ✅ No routing touched |
| No M5.3 animation changes | ✅ Animations untouched |
| Did not start M7 | ✅ M7 not started |
| M6.1 complete, awaiting approval | ✅ Stopped after M6.1 |

---

**Report generated: 2026-11-01**  
**M6.1 complete. Awaiting review and approval.**
