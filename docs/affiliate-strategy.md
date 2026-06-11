# NekoClub Affiliate Strategy

*Written June 2026. Review before applying to any programme.*

---

## Overview

NekoClub monetises through affiliate links on `/gear` product cards and `/brands` brand cards. The stack is layered: Amazon Associates for mass-market coverage → specialist networks for premium brands → Skimlinks as an automatic backstop for everything else.

---

## Amazon Associates

### Eligibility and the 3-sale rule

Amazon Associates is the highest-priority programme: it covers roughly 70 % of the products in `lib/products.ts`. However, Amazon enforces a **strict eligibility rule**:

> You must generate **3 qualifying sales within 180 days** of account approval; otherwise your application is rejected and you must reapply.

**Apply once the site has traffic**, not on day one. A few hundred monthly visitors with organic clicks on product cards is sufficient. Soft targets before applying:

- 500+ unique monthly visitors (Google Analytics / Vercel Analytics)
- At least one /gear or /brands page in the top 10 for a long-tail keyword
- At least one real cat-product recommendation visible on every page via `RelatedGear`

### Tag format and activation

1. Apply at https://affiliate-program.amazon.com
2. After approval, set `NEXT_PUBLIC_AMAZON_TAG=yourstore-20` (or your regional equivalent) in **Vercel → project → Settings → Environment Variables**
3. Redeploy (or wait for the next Vercel build) — `withAmazonTag()` in `lib/products.ts` appends `?tag=yourstore-20` to every `amazonHref` at build time
4. No code changes needed

Regional stores follow the same pattern: `yourstore-21` (UK), `yourstore-23` (CA), etc. Run one tag per storefront; the current code appends the single env-var tag to all Amazon links.

### Payout rates (approximate, as of 2026)

| Category | Rate |
|----------|------|
| Pet Supplies (food, treats, litter) | 4 % |
| Pet Supplies (toys, furniture, tech) | 4 % |
| Electronics (pet cameras, GPS trackers) | 2.5 % |
| Apparel & Luggage (carriers) | 4 % |

Average blended rate for NekoClub's product mix: ~3.5 %. On a $30 average order value, that's roughly $1.05 per referred purchase.

---

## Network mapping for the ~33 brands in `lib/brands.ts`

| Brand | Recommended network |
|-------|-------------------|
| Chewy (pet specialty) | Chewy Affiliate / Partnerize |
| PetSmart | Impact |
| Petco | Impact |
| Royal Canin, Hill's, Purina | Amazon Associates or brand-direct |
| Litter-Robot | Direct (litter-robot.com affiliate page) |
| PrettyLitter | PrettyLitter.com affiliate / Impact |
| Smalls, The Farmer's Dog | Brand-direct (subscription programmes) |
| SureFeed / Sure Petcare | Amazon Associates (UK) or Rakuten |
| Feliway | Amazon Associates |
| Yeowww!, Da Bird, Cat Dancer | Amazon Associates |
| Petcube | Amazon Associates or brand-direct |
| Tractive | Tractive affiliate (impact.com) |
| Necoichi | Amazon Associates |
| Sleepypod | Amazon Associates |
| Sherpa Pet | Amazon Associates |
| FURminator, KONG | Amazon Associates |
| K&H Pet Products | Amazon Associates |
| FEANDREA (SONGMICS) | Amazon Associates |
| Modkat | Amazon Associates |
| Dr. Elsey's | Amazon Associates |
| INABA / Churu | Amazon Associates |
| Temptations | Amazon Associates |
| Petlibro | Amazon Associates |
| All others | Skimlinks backstop |

---

## Skimlinks

Skimlinks is a **sub-affiliate network**: once the script is live (gated on `NEXT_PUBLIC_SKIMLINKS_ID`), it automatically detects outbound links to thousands of retailers and monetises them without any per-merchant sign-up.

- **Signup**: https://skimlinks.com/publishers/
- **Rate**: Skimlinks takes ~25 % of the commission, you keep ~75 %
- **Activation**: set `NEXT_PUBLIC_SKIMLINKS_ID` in Vercel env vars → redeploy
- **Best for**: brands not covered by Amazon Associates or a direct programme (Chewy, Zazzle, smaller cat brands)

Skimlinks is the right backstop for early-stage traffic before Amazon Associates eligibility is met.

---

## Activation sequence (recommended order)

1. **Skimlinks first** — low bar to join, no sales requirement. Gets any outbound click monetised immediately. Set `NEXT_PUBLIC_SKIMLINKS_ID` in Vercel.
2. **Amazon Associates after first traffic** — apply once you see consistent visitors. Set `NEXT_PUBLIC_AMAZON_TAG` in Vercel.
3. **Specialist networks** — Chewy/Partnerize and Tractive/Impact are the highest-value gaps after Amazon. Apply once Amazon is generating sales.

---

## Notes

- All affiliate links must carry `rel="sponsored nofollow noopener noreferrer"` — already enforced by `AffiliateCard` and `BrandCard`.
- The mandatory Amazon disclosure sentence ("As an Amazon Associate I earn from qualifying purchases.") is live on `/disclosure`.
- Never fabricate price data or review scores in JSON-LD — Amazon's ToS and Google's policies both prohibit it.
- The `NEXT_PUBLIC_AMAZON_TAG` env var is build-time inlined (`NEXT_PUBLIC_*`), so a redeploy is required to change the tag.
