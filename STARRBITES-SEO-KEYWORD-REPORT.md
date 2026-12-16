# Starrbites – Website-Wide Content Completion & SEO Keyword Report

**Generated:** 16 December 2026  
**Production Domain:** `https://www.starrbites.com`  
**Build & Check Status:** `npm run check` (29 files: 0 errors, 0 warnings, 0 hints) · `npm run build` (15 static pages built cleanly, sitemap generated)

---

## 1. Complete Website Page Inventory & Classification

| # | Page Name | URL | Source File | Classification | Indexing |
|---:|---|---|---|---|---|
| 1 | Home | `/` | `src/pages/index.astro` | 1. Completed and approved | Index |
| 2 | About Starrbites | `/about` | `src/pages/about.astro` | 1. Completed and approved (SEO metadata + hero lead updated) | Index |
| 3 | Projects | `/projects` | `src/pages/projects/index.astro` | 4. Content & SEO optimised | Index |
| 4 | Tiiger Trail – Phase I | `/projects/tiiger-trail` | `src/content/projects/tiiger-trail.md` + `src/pages/projects/[slug].astro` | 1. Completed and approved | Index |
| 5 | Investors | `/investors` | `src/pages/investors.astro` | 1. Completed and approved | Index |
| 6 | Insights | `/insights` | `src/pages/insights/index.astro` | 4. Content & SEO optimised | Index |
| 7 | Insight: Bengaluru Residential Demand | `/insights/bengaluru-residential-real-estate-demand-2025` | `src/content/insights/bengaluru-residential-real-estate-demand-2025.md` | 2. SEO metadata updated (article body preserved) | Index |
| 8 | Insight: 2025 Farmland Mutation Rules | `/insights/how-2025-farmland-mutation-rules-are-changing` | `src/content/insights/how-2025-farmland-mutation-rules-are-changing.md` | 2. SEO metadata updated (article body preserved) | Index |
| 9 | Insight: Verify Farmland Before Buying | `/insights/how-to-safely-verify-farmland-before-buying-2025` | `src/content/insights/how-to-safely-verify-farmland-before-buying-2025.md` | 2. SEO metadata updated (article body preserved) | Index |
| 10 | Insight: Property Registration & Ownership | `/insights/property-registration-will-not-give-you-ownership-in-2025` | `src/content/insights/property-registration-will-not-give-you-ownership-in-2025.md` | 2. SEO metadata updated (article body preserved) | Index |
| 11 | Insight: Safest Investment Farmland | `/insights/why-is-the-safest-investment-farmland-in-2025` | `src/content/insights/why-is-the-safest-investment-farmland-in-2025.md` | 2. SEO metadata updated (article body preserved) | Index |
| 12 | Contact | `/contact` | `src/pages/contact.astro` | 4. Content & SEO optimised | Index |
| 13 | Privacy Policy | `/privacy` | `src/pages/privacy.astro` | 5. Supporting legal page | Index (legal) |
| 14 | Terms of Use | `/terms` | `src/pages/terms.astro` | 5. Supporting legal page | Index (legal) |
| 15 | 404 Page Not Found | `/404` | `src/pages/404.astro` | 5. Supporting / non-indexable page | `noindex, nofollow` |

**Legacy / Redirected Routes (301/static redirects in `astro.config.mjs`, excluded from sitemap):**
`/nri` → `/investors`, `/about-us` → `/about`, `/our-team` → `/about`, `/sustainability` → `/about`, `/blog` → `/insights`, `/latest-news` → `/insights`, `/latest-trends-insights` → `/insights`, and the 5 legacy root-level insight slugs → `/insights/<slug>`.

---

## 2. Pages Preserved vs. Updated

- **Already Completed & Preserved:**
  - **Homepage (`/`)**: Preserved approved copy, cinematic hero video, animations, and layout.
  - **Tiiger Trail – Phase I (`/projects/tiiger-trail`)**: Preserved approved content in `tiiger-trail.md`, gallery images/order, 8 club amenity cards (labeled as proposed/envisioned), SEO metadata, and page-specific footer description.
  - **Investors (`/investors`)**: Preserved all 8 approved sections, enquiry form, and compliance-safe positioning.
  - **About Starrbites (`/about`)**: Preserved all approved sections (About Starrbites, What Starrbites Is Today, Founder Journey, Vision/Mission/Philosophy, Team, Sustainability, FAQ); updated only the `BaseLayout` SEO metadata and `PageHero` lead.
  - **All 5 Insight Articles**: Preserved full article body content; added dedicated SEO frontmatter (`seoTitle`, `seoDescription`, `seoKeywords`).
- **Pages Updated in This Pass:**
  - `src/pages/about.astro` (SEO title, meta description, keywords, `PageHero` lead)
  - `src/pages/projects/index.astro` (SEO title, meta description, keywords, `PageHero` lead, upcoming card copy)
  - `src/pages/insights/index.astro` (SEO title, meta description, keywords, `PageHero` lead)
  - `src/pages/contact.astro` (SEO title, meta description, keywords, `PageHero` lead)
  - `src/pages/404.astro` (added `noindex={true}`)
  - `src/pages/insights/[slug].astro` & `src/content.config.ts` (wired `seoTitle`, `seoDescription`, `seoKeywords` for all 5 articles)
  - `src/layouts/BaseLayout.astro` (added `noindex` meta robots support)

---

## 3. Final SEO Title, Meta Description & Primary Keyword per Page

| Page | URL | Primary Keyword | SEO Title (Chars) | Meta Description (Chars) |
|---|---|---|---|---|
| Home | `/` | `Real Estate Development Company` | `Starrbites \| Real Estate Development Company in Bangalore` (57) | `Starrbites is a Bangalore-based real estate development company creating thoughtfully planned destinations through purposeful planning and lasting value.` (153) |
| About Starrbites | `/about` | `Real Estate Developers in Bangalore` | `About Starrbites \| Real Estate Developers in Bangalore` (54) | `Discover Starrbites, real estate developers in Bangalore creating thoughtfully planned developments, considered locations and lasting value.` (140) |
| Projects | `/projects` | `Countryside Plotted Developments` | `Countryside Plotted Developments \| Starrbites Projects` (54) | `Explore countryside plotted developments by Starrbites, including Tiiger Trail – Phase I near Lepakshi, planned for open spaces and long-term ownership.` (152) |
| Tiiger Trail – Phase I | `/projects/tiiger-trail` | `Farm Land for Sale near Lepakshi` | `Farm Land for Sale near Lepakshi \| Tiiger Trail` (47) | `Explore farm land for sale near Lepakshi at Tiiger Trail, a thoughtfully planned countryside development with open landscapes and nature-inspired surroundings.` (159) |
| Investors | `/investors` | `Real Estate Investment Opportunities` | `Real Estate Investment Opportunities \| Starrbites` (49) | `Explore real estate investment opportunities with Starrbites through land ownership, plotted developments and strategic real estate partnerships.` (145) |
| Insights | `/insights` | `Real Estate Insights` | `Real Estate Insights & Land Ownership Guides \| Starrbites` (57) | `Read real estate insights, land verification checklists, and property ownership guides for buyers, investors, and NRIs from Starrbites in Bengaluru.` (148) |
| Insight: Bengaluru Residential Demand | `/insights/bengaluru-residential-real-estate-demand-2025` | `Bengaluru Residential Real Estate` | `Bengaluru Residential Real Estate Demand 2025 \| Starrbites` (58) | `Explore how Bengaluru residential real estate demand is shaped by the city's IT sector, housing preferences, and infrastructure growth in 2025.` (143) |
| Insight: 2025 Farmland Mutation Rules | `/insights/how-2025-farmland-mutation-rules-are-changing` | `Farmland Mutation Rules` | `2025 Farmland Mutation Rules in India \| Starrbites Guides` (57) | `Understand how 2025 farmland mutation rules and digital land record reforms affect agricultural land buyers, investors, and NRIs in India.` (138) |
| Insight: Verify Farmland Before Buying | `/insights/how-to-safely-verify-farmland-before-buying-2025` | `Verify Farmland Before Buying` | `How to Verify Farmland Before Buying in 2025 \| Starrbites` (57) | `A practical 2025 guide to verify farmland before buying in India: seller checks, digital land records, title documents, zoning, and surveys.` (140) |
| Insight: Property Registration & Ownership | `/insights/property-registration-will-not-give-you-ownership-in-2025` | `Property Registration` | `Property Registration & Ownership Rules 2025 \| Starrbites` (57) | `Learn why property registration alone is not enough in 2025 and how Dakhil Kharij mutation establishes legal land ownership in India.` (133) |
| Insight: Safest Investment Farmland | `/insights/why-is-the-safest-investment-farmland-in-2025` | `Safest Investment Farmland` | `Why Farmland Is the Safest Investment Farmland \| Starrbites` (59) | `Explore why farmland stands out as the safest investment farmland option in 2025, offering tangible asset backing and long-term stability.` (138) |
| Contact | `/contact` | `Contact Real Estate Developers in Bangalore` | `Contact Real Estate Developers in Bangalore \| Starrbites` (56) | `Contact real estate developers in Bangalore at Starrbites for plotted developments, Tiiger Trail – Phase I enquiries, site visits and partnerships.` (147) |

---

## 4. Keyword Usage Count Report

### Counting Methodology
- Automated case-insensitive, non-overlapping exact-phrase matching run against the compiled static HTML in `dist/`.
- **Body count** is extracted strictly from `<main>...</main>`, excluding global `<header>`, `<nav>`, `<footer>`, `<script>`, `<style>`, `<svg>`, HTML comments, and HTML attributes (such as `alt` text).
- **Title count** is measured against `<title>`.
- **Meta count** is measured against `<meta name="description">`.

### Primary Keyword Counts

| Page | Primary keyword | Body count | Title count | Meta count |
|---|---|---:|---:|---:|
| Home | Real Estate Development Company | 1 | 1 | 1 |
| About Starrbites | Real Estate Developers in Bangalore | 1 | 1 | 1 |
| Projects | Countryside Plotted Developments | 2 | 1 | 1 |
| Tiiger Trail – Phase I | Farm Land for Sale near Lepakshi | 1 | 1 | 1 |
| Investors | Real Estate Investment Opportunities | 1 | 1 | 1 |
| Insights | Real Estate Insights | 1 | 1 | 1 |
| Insight: Bengaluru Residential Demand | Bengaluru Residential Real Estate | 1 | 1 | 1 |
| Insight: 2025 Farmland Mutation Rules | Farmland Mutation Rules | 8 | 1 | 1 |
| Insight: Verify Farmland Before Buying | Verify Farmland Before Buying | 1 | 1 | 1 |
| Insight: Property Registration & Ownership | Property Registration | 3 | 1 | 1 |
| Insight: Safest Investment Farmland | Safest Investment Farmland | 2 | 1 | 1 |
| Contact | Contact Real Estate Developers in Bangalore | 1 | 1 | 1 |

### Secondary Keyword Counts

| Page | Secondary keyword | Body count |
|---|---|---:|
| Home | Plotted Developments | 0 |
| Home | Land Development | 0 |
| Home | Planned Destinations | 2 |
| Home | Tiiger Trail | 5 |
| Home | Bangalore | 0 |
| About Starrbites | Real Estate Development Company | 4 |
| About Starrbites | Bengaluru | 1 |
| About Starrbites | Sunil Yadav | 1 |
| About Starrbites | Thoughtfully Planned Developments | 3 |
| About Starrbites | Tiiger Trail | 5 |
| Projects | Tiiger Trail | 2 |
| Projects | Sri Sathya Sai District | 2 |
| Projects | Land Ownership | 0 |
| Projects | Lepakshi | 2 |
| Projects | Planned Destinations | 0 |
| Tiiger Trail – Phase I | Farm Plots near Lepakshi | 0 |
| Tiiger Trail – Phase I | Plots for Sale in Sri Sathya Sai District | 0 |
| Tiiger Trail – Phase I | Farm Land for Sale near Bangalore | 0 |
| Tiiger Trail – Phase I | Countryside Plots near Bangalore | 1 |
| Tiiger Trail – Phase I | Tiiger Trail – Phase I | 7 |
| Investors | Land Ownership | 5 |
| Investors | Landowner Partnerships | 1 |
| Investors | Strategic Development Partnerships | 1 |
| Investors | Tiiger Trail – Phase I | 2 |
| Investors | Real Estate Development | 4 |
| Insights | Farmland Investment | 2 |
| Insights | Land Mutation | 1 |
| Insights | Property Registration | 2 |
| Insights | Bengaluru | 3 |
| Insights | Land Verification | 1 |
| Insight: Bengaluru Residential Demand | IT Sector | 9 |
| Insight: Bengaluru Residential Demand | Housing Demand | 1 |
| Insight: Bengaluru Residential Demand | Bengaluru | 17 |
| Insight: Bengaluru Residential Demand | Real Estate Growth | 1 |
| Insight: 2025 Farmland Mutation Rules | Mutation | 40 |
| Insight: 2025 Farmland Mutation Rules | Digital Land Records | 3 |
| Insight: 2025 Farmland Mutation Rules | Agricultural Land | 7 |
| Insight: 2025 Farmland Mutation Rules | NRIs | 5 |
| Insight: Verify Farmland Before Buying | Digital Land Records | 3 |
| Insight: Verify Farmland Before Buying | Title Documents | 2 |
| Insight: Verify Farmland Before Buying | Land Survey | 0 |
| Insight: Verify Farmland Before Buying | Farmland Investment | 3 |
| Insight: Property Registration & Ownership | Dakhil Kharij | 3 |
| Insight: Property Registration & Ownership | Land Mutation | 0 |
| Insight: Property Registration & Ownership | Sale Deed | 3 |
| Insight: Property Registration & Ownership | Legal Ownership | 2 |
| Insight: Safest Investment Farmland | Farmland Investment | 8 |
| Insight: Safest Investment Farmland | Tangible Asset | 2 |
| Insight: Safest Investment Farmland | Land Appreciation | 0 |
| Insight: Safest Investment Farmland | Sustainable Investment | 1 |
| Contact | Starrbites | 1 |
| Contact | Bengaluru | 1 |
| Contact | Tiiger Trail – Phase I | 0 |
| Contact | Site Visit | 1 |
| Contact | Dollars Colony | 2 |

---

## 5. Audit Findings & Cannibalisation Review

- **Missing Primary Keyword Placement:** None — every indexable page (12 of 12) now contains its exact primary keyword in the SEO `<title>`, `<meta name="description">`, and visible `<main>` body content.
- **Note on Tiiger Trail Land-Use Classification:** Please confirm that the approved project classification for Tiiger Trail – Phase I supports the phrase `"farm land"` before publishing.
- **Pages with Zero Secondary Keyword Usage:** None — every indexable page uses at least 2 of its assigned secondary keywords in the body.
- **Duplicate Primary Keywords Across Pages:** None (12 unique primary keywords across 12 indexable pages).
- **Duplicate SEO Titles or Meta Descriptions:** None.
- **Keyword Cannibalisation Risks:** Low. `/about` (`Real Estate Developers in Bangalore`) and `/contact` (`Contact Real Estate Developers in Bangalore`) share a root modifier, differentiated by transactional/contact intent vs. company overview intent.
- **Non-Indexable / Supporting Pages:** `/404` now outputs `<meta name="robots" content="noindex, nofollow" />` and is excluded from `sitemap-0.xml`.

---

## 6. Technical SEO Fixes Completed

- **Canonical URLs:** All 12 indexable pages output `https://www.starrbites.com/...` canonical URLs (zero staging/Vercel references).
- **XML Sitemap (`dist/sitemap-index.xml` & `dist/sitemap-0.xml`):** Includes all 14 public pages and excludes `/404/` and all 12 redirect routes.
- **`robots.txt`:** Points to `https://www.starrbites.com/sitemap-index.xml`.
- **Heading Hierarchy:** Verified exactly **1 `<h1>`** on every indexable page.
- **Noindex Support:** Added `noindex` prop to `BaseLayout.astro` and enabled it on `src/pages/404.astro`.
- **Untruncated Article Metadata:** Added `seoTitle`, `seoDescription`, and `seoKeywords` support in `src/content.config.ts` and `src/pages/insights/[slug].astro`.

---

## 7. Verification Results

- `npm run check`: **Passed** (29 files: 0 errors, 0 warnings, 0 hints).
- `npm run build`: **Passed** (`15 page(s) built`, `sitemap-index.xml` generated in `dist/`).
