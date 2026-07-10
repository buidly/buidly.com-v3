# Tier 2b content review — verify before production push

Copy drafted for the five landing pages beyond what already existed on the site.
Check each; edit the matching `content/services/<slug>.ts` if wrong.

## Hero sublines (drafted)
- [ ] mvp: "A production-ready first version… architecture, security, and scale built in from day one."
- [ ] apps: "Custom web and mobile applications shaped around how your team actually works…"
- [ ] saas: "Multi-tenant SaaS platforms engineered for paying customers — **billing**, reliability, and scale…" — "billing" is NOT site-backed; keep or cut?
- [ ] ai: "LLM, RAG, and automation systems wired into your product… not demo-ware."
- [ ] web3: "…cross-chain infrastructure holding nine figures."

## Timeline chips
- [ ] mvp: "Burnify shipped to production in 6 weeks" (site-backed via service example) — OK as hero chip?
- [ ] saas: "Surflux went from zero to production in 11 weeks" (site-backed) — OK even though Surflux is infra rather than classic SaaS?
- [ ] web3: "$100M+ secured across 4 chains, zero incidents" (site-backed)
- [ ] apps/ai: "Fixed scope and quote within 48 hours" (site-backed)

## FAQ answers (all drafted — spot the risky ones)
- [ ] mvp: "Will I have to rebuild it later?" answer claims the MVP is a lasting foundation — comfortable?
- [ ] apps: "we ship web, iOS, and Android" — accurate service coverage?
- [ ] apps: Materia Prima described as "a board game company; we built their companion app" — accurate?
- [ ] ai: "Our support agent for a SaaS client handles 2k+ tickets a month" — still current?
- [ ] web3: "audit scope for your project is fixed during the design stage" — is that actually how you handle audits?
- [ ] web3: "production work across Sui, MultiversX, Solana, and Ethereum" — complete/accurate list?
- [ ] All five: "quote is fixed before we write code" phrasing — matches how you actually quote?

## Meta titles/descriptions
- [ ] Five metaTitle/metaDescription pairs in content/services/*.ts — skim for tone.

## Structural decisions to confirm
- [ ] Homepage "Scope this work" buttons now go to landing pages instead of the booking section — happy with the extra hop for warm homepage visitors? (Landing pages have their own booking embed.)
- [ ] mvp/apps proof sections are quote-only (no case-study pages exist for them yet) — fine until Burnify/Materia Prima case pages exist?
