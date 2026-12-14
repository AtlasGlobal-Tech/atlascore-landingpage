# Security

Version 0.1 is an engineering foundation, not a production payment service.

Never disclose secrets, customer records or production payloads in public issues. Use GitHub private vulnerability reporting only if offered by the repository, or contact the organization owner through an established private channel. No dedicated security mailbox or response SLA is confirmed.

Report component/revision, synthetic reproduction, impact and mitigation. Rotate exposed credentials at their provider; deleting a commit is insufficient.

Seeds, private signing/blinding keys, merchant/provider keys and PII are forbidden in browser source, fixtures and logs. Public wallet metadata can be sensitive. Before production: named owner/contact, real-provider threat model, scoped credentials, dependency validation, backup/restore and engine release gates.
