# Isolated ChatGPT-hosted showTime demonstration

The hosted academic demo is maintained in its own Git repository at `.sites-checkout/` in this directory, using Sites project `appgprj_6b1e91ee75248191b0abb9feaf1b4ba9`.

- Original application: the existing .NET project, Razor views, controllers, original PostgreSQL connections, and queries remain separate.
- Hosted demo: JavaScript Worker adapter, synthetic catalog, and separate Cloudflare D1 `DB` binding.
- No original database read, copy, export, restore, schema change, or data update was performed for this demo.
- Per-visitor synthetic data persists online; platform ChatGPT sign-in enables an account-associated demo workspace on multiple devices. Guest data is browser-associated and not automatically merged on sign-in.
- Real payments, OTP, ticket admission, production reporting, and original RBAC are not implemented in the academic adapter. Payments and full demo refunds are simulated, and tickets are not valid for entry.

## Future original deployment

Use the original project and preserved PostgreSQL queries on a .NET-compatible host. Do not point this demo adapter at the original database: it intentionally has no original connection or SQL support. The original free-cloud deployment preparation remains documented in `Docs/FREE_HOSTING.md`.

The nested Site source repository can be re-opened through the Sites source workflow for the project ID above. It has its own descriptive commits and build/behavior tests.

## Published deployment

- Public URL: https://showtime.an-amarnath67.chatgpt.site
- Saved Site version: 2
- Site source commit: `1455d5a6a089de341665455b7c20e12ba8fe52ae`
- Deployment: `appgdep_6b200af69f10819182920e3a990ca60c` (succeeded)
- Checks: 12 adapter/client checks passed; live isolated-database bootstrap, virtual wallet credit, seat booking/debit, cancellation/refund, and test-workspace reset passed. Root, UI assets and legacy-route aliases returned HTTP 200. The ChatGPT sign-in endpoint returned its expected redirect; interactive sign-in was not browser-tested.
- Browser visual checks were unavailable because the browser access host was unavailable.
