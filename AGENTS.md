# Repository instructions

Read README.md, STATUS.md and docs/README.md first. Preserve engine/wallet/presentation boundaries and existing work. Use focused, reversible commits with concrete verification evidence.

- Never publish credentials, seeds, signing/private blinding keys, real payer records, production payloads or sensitive wallet references.
- Derive tenant identity from authentication. Brand is presentation, never authorization.
- Money uses integer minor units or atomic decimal strings.
- Sandbox is default. Live DB changes, provider routing, deployments and fund movement require their own operational scope.
- Agents may inspect, prepare and test. Financial execution requires scoped policy and durable approval provenance; a client boolean is not authorization.
- Distinguish implemented, sandbox, planned, unverified and decision pending. Update contracts/status and report unavailable checks honestly.
- No automatic delegation is required. Do not invent owners, partners, certifications, SLA or live capabilities.
