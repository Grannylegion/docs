# Repair review only

- Node 22 selected for compatibility; complete a frozen-lockfile install, typecheck, lint configuration review, production build and dependency security audit before merging.
- Search indexing workflow replaced with an inert manual notice; original retained under repair-originals.
- Export API denies requests without a suitably configured secret and returns 405 for unsupported methods.
- Keep upstream attribution and MIT license. No new external credentials or deployment.
- Rulesets were empty and main was reported unprotected; account settings still need owner review.
