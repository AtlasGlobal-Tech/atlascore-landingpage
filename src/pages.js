export const pages={
  "architecture": {
    "title": "Architecture",
    "description": "Private event streams, structured context, policy decisions and explicit execution boundaries.",
    "heading": "Many signals.<br><span>One clear architecture.</span>",
    "lead": "Separate observation, context and permission. Keep the operational core inside a perimeter you control.",
    "sections": [
      {
        "id": "boundaries",
        "title": "Three layers. Explicit responsibilities.",
        "html": "<p>AtlasCore separates external adapters, the private operational core and presentation interfaces. A brand changes presentation; it never grants authorization.</p><ul><li><strong>Input layer:</strong> API webhooks, system events and normalized observations from separately validated adapters.</li><li><strong>Private core:</strong> authenticated tenant context, streams, structured memory, policy evaluation and audit records.</li><li><strong>Control layer:</strong> internal tools, tenant interfaces and operator review. Action execution has its own authorization boundary.</li></ul>"
      },
      {
        "id": "pipeline",
        "title": "From event to operational context.",
        "html": "<p>The BRAIN ingestion service records normalized events with a source identifier, tags and processing status. It scopes the supplied deduplication key to the authenticated tenant. Repeated input is acknowledged without overwriting the first observation.</p><p>Memory nodes use a stable tenant, type and key identity. Identical updates preserve their timestamp. Verified, inferred and pending-review information remain distinguishable.</p><div class=\"callout\">An ingested event is an observation. It does not confirm settlement, change a payment state or authorize an agent action.</div>"
      },
      {
        "id": "policies",
        "title": "Evaluate policy. Record the decision.",
        "html": "<p>The policy evaluator reads the tenant and agent policy, checks an exact action allowlist and compares declared amounts against a single-operation cap using integer minor units. Missing or inactive policies deny permission.</p><p>A human approval requirement produces a blocking result. Every well-formed evaluation writes a decision record in the same transaction. Audit failure prevents a successful response.</p><p>A future executor must bind fresh policy checks and durable approval provenance to the exact action. Policy permission alone is not an execution receipt.</p>"
      },
      {
        "id": "watch-only",
        "title": "A watch-only telemetry boundary.",
        "html": "<p>The design admits observations from public on-chain and off-chain data through controlled adapters. The wallet foundation currently provides metadata and public-reference boundaries, not a chain connection.</p><p>Network querying, address derivation, transaction construction, private-key signing and broadcast are not implemented. No private signing material belongs in the telemetry layer.</p>"
      },
      {
        "id": "status",
        "title": "Capability and delivery status.",
        "html": "<table><thead><tr><th scope=\"col\">Capability</th><th scope=\"col\">Scope</th></tr></thead><tbody><tr><td>Normalized streams, memory, policy audit</td><td>Implemented and tested foundation</td></tr><tr><td>Authenticated charge lifecycle, webhook validation, allocation journal</td><td>Sandbox</td></tr><tr><td>Automated correlation, real chain connectors, action executor</td><td>Planned</td></tr><tr><td>Production financial processing and custody</td><td>Not offered by this website</td></tr></tbody></table><p>Private deployment requires separate security, recovery, operational and release validation. No production deployment is implied by this presentation.</p>"
      }
    ]
  },
  "security": {
    "title": "Security & audit",
    "description": "Authenticated tenant boundaries, watch-only observations, blocking agent policies and transactional audit evidence.",
    "heading": "Control by design.<br><span>Evidence by default.</span>",
    "lead": "Trust boundaries should be understandable before they are operational. AtlasCore makes identity, permission and evidence separate concerns.",
    "sections": [
      {
        "id": "identity",
        "title": "Identity before operational access.",
        "html": "<p>BRAIN routes require both an internal service credential and an authenticated, active tenant credential. The server derives tenant identity from authentication. A mismatched tenant in the path or request is rejected.</p><p>Checkout capabilities authorize one limited session view. They cannot grant access to BRAIN data or other tenants.</p>"
      },
      {
        "id": "integrity",
        "title": "Protect the integrity of inputs.",
        "html": "<p>The sandbox payment webhook contract verifies a timestamp and HMAC signature over the exact raw request bytes, with a bounded replay window. Verification selects the account-specific secret before accepting an event.</p><p>Generic BRAIN event ingestion is a separate internal, authenticated interface. Normalized adapter input is not automatically cryptographic proof of an external event. Adapter-specific source validation remains its own responsibility.</p>"
      },
      {
        "id": "guardrails",
        "title": "Agent guardrails deny by default.",
        "html": "<ul><li>Exact action allowlists, scoped to the authenticated tenant and agent.</li><li>Single-operation amount limits using exact decimal interpretation.</li><li>Missing, inactive or nonmatching policies block permission.</li><li>Human approval requirements block automatic permission.</li><li>Context memory cannot grant or override policy authorization.</li></ul><div class=\"callout\">No client boolean constitutes human approval. No agent execution or fund movement occurs during policy evaluation.</div>"
      },
      {
        "id": "audit",
        "title": "A decision must leave a record.",
        "html": "<p>Policy evaluation records the action, policy reference, decision reason and declared amount alongside tenant and agent identity. The decision and its evidence commit together.</p><p>Payment transitions and allocation entries remain separate from telemetry. A policy decision is not a transaction receipt or evidence of settlement.</p><p>Database access controls, append-only journal permissions, retention, backups and tested restores must be configured and verified for each deployment. This foundation does not claim tamper-proof storage or external security certification.</p>"
      },
      {
        "id": "minimization",
        "title": "Keep sensitive material out.",
        "html": "<p>Normalize and redact observations before ingestion. Credentials, private signing material, personal payer records and sensitive wallet references do not belong in source code, fixtures or public documentation.</p><p>This institutional website uses local assets and browser-side interactions. It does not request wallet connections, payment details, account registration or file uploads.</p><p>To coordinate a security report, use the security policy in the <a href=\"https://github.com/AtlasGlobal-Tech/atlascore-landingpage/security/policy\">institutional website repository</a>. Do not post secrets or exploitable operational details in public issues.</p>"
      }
    ]
  },
  "company": {
    "title": "Company",
    "description": "Atlas Global Tech Ltd: corporate profile, software infrastructure scope and institutional governance for AtlasCore.",
    "heading": "Independent thinking.<br><span>Accountable engineering.</span>",
    "lead": "AtlasCore is the institutional software infrastructure project presented by Atlas Global Tech Ltd.",
    "sections": [
      {
        "id": "profile",
        "title": "Corporate profile.",
        "html": "<dl class=\"facts\"><div><dt>LEGAL ENTITY</dt><dd>Atlas Global Tech Ltd</dd></div><div><dt>JURISDICTION</dt><dd>United Kingdom · England & Wales</dd></div><div><dt>TECHNOLOGY FOCUS</dt><dd>Data orchestration & private AI infrastructure</dd></div><div><dt>ENGINEERING ORGANIZATION</dt><dd><a href=\"https://github.com/AtlasGlobal-Tech\">AtlasGlobal-Tech</a></dd></div></dl>"
      },
      {
        "id": "purpose",
        "title": "Build understanding without surrendering control.",
        "html": "<p>Our technical direction brings event streams, operational memory and policy evaluation into a private, modular foundation. We value explicit responsibilities, traceable decisions and evidence-backed delivery.</p><p>The intended audience includes engineering teams, software integrators, infrastructure partners and institutional reviewers assessing the technical scope of the project.</p>"
      },
      {
        "id": "scope",
        "title": "Software infrastructure. A defined scope.",
        "html": "<p>AtlasCore is presented as a B2B software engineering and infrastructure project. This website does not offer banking, payment institution services, investment products, financial intermediation or custody of client funds.</p><p>The current payment engine is sandbox-only. The telemetry design is watch-only. Private-key signing, transaction broadcast, live financial execution and production custody are not part of this institutional offering.</p>"
      },
      {
        "id": "governance",
        "title": "Evidence before operational claims.",
        "html": "<p>Implemented capabilities, sandbox behavior and planned work are documented separately. Technical checks are evidence for a particular software revision, not a regulatory approval, security certification or service guarantee.</p><p>Corporate due diligence should use current company records and directly supplied verification documents. This page is an overview and does not replace independent KYB checks.</p>"
      },
      {
        "id": "resources",
        "title": "Institutional resources.",
        "html": "<ul><li><a href=\"/architecture\">Architecture and capability scope</a></li><li><a href=\"/security\">Security principles and audit boundaries</a></li><li><a href=\"/privacy\">Website privacy notice</a></li><li><a href=\"/terms\">Website terms</a></li><li><a href=\"https://github.com/AtlasGlobal-Tech\">Engineering organization</a></li></ul>"
      }
    ]
  },
  "privacy": {
    "title": "Privacy notice",
    "description": "The AtlasCore institutional website data boundary, local interactions and external resource links.",
    "heading": "A minimal website.<br><span>A clear data boundary.</span>",
    "lead": "Website privacy notice · 14 December 2026. This notice describes the institutional website, not separately deployed AtlasCore software.",
    "sections": [
      {
        "id": "site",
        "title": "What this website does.",
        "html": "<p>The site serves public institutional pages and local visual assets. The interactive visualization and policy examples run in your browser. They do not connect to a wallet or operational BRAIN API.</p><p>There are no contact forms, account registrations, analytics scripts, advertising pixels or marketing cookies in the site code. The site does not use local storage to track your visits.</p>"
      },
      {
        "id": "hosting",
        "title": "Ordinary web delivery.",
        "html": "<p>Your browser sends technical information needed to request a website, which can include an IP address, request time, browser information and requested path. The hosting operator may process ordinary delivery or security logs according to the deployed hosting configuration.</p><p>Hosting settings govern log retention. This site does not add behavioral profiling, advertising systems or personal-data collection forms.</p>"
      },
      {
        "id": "external",
        "title": "External resources.",
        "html": "<p>Links to engineering resources open services operated separately from this website. Their own privacy notices apply when you visit them. The site uses a no-referrer policy and no embedded third-party content or remote fonts.</p>"
      },
      {
        "id": "changes",
        "title": "Changes and enquiries.",
        "html": "<p>If account features, forms, analytics or other data collection are introduced, this notice must be updated to describe the actual processing and contact channel. No such collection is implemented in this version.</p><p>See the <a href=\"/company\">company page</a> for institutional information. Do not send personal records or sensitive data through public code issues.</p>"
      }
    ]
  },
  "terms": {
    "title": "Website terms",
    "description": "Scope and use of the AtlasCore institutional website and its illustrative content.",
    "heading": "An institutional view.<br><span>A defined purpose.</span>",
    "lead": "Website terms · 14 December 2026. These terms explain the scope of this presentation and its illustrative content.",
    "sections": [
      {
        "id": "purpose",
        "title": "Purpose of the website.",
        "html": "<p>This site provides an institutional overview of AtlasCore and its technical direction. Product descriptions distinguish existing foundations, sandbox behavior and planned capabilities. Content may evolve as development progresses.</p><p>The website is informational. It does not create a hosting agreement, managed service commitment, financial service relationship or investment offer.</p>"
      },
      {
        "id": "examples",
        "title": "Illustrations and examples.",
        "html": "<p>The data globe is an artistic concept visualization. The policy evaluator shows synthetic, predetermined scenarios locally in the browser. Neither represents live telemetry, financial activity, network availability or an actual authorization.</p><p>No example on this site should be used as an instruction to sign, broadcast, transfer, settle or custody assets.</p>"
      },
      {
        "id": "software",
        "title": "Software and deployment.",
        "html": "<p>Any use of separately supplied software is subject to its repository license and any applicable written agreement. This website does not grant access to private code, operational APIs, credentials or production environments.</p><p>Before operational deployment, assess security, recovery, policies, permissions and the documented release requirements for the specific software revision.</p>"
      },
      {
        "id": "links",
        "title": "Resources and enquiries.",
        "html": "<p>External resources have their own terms and may change. Technical and corporate descriptions on this page are not a substitute for independent diligence or a directly agreed commercial contract.</p><p>Visit <a href=\"/company\">Company & governance</a> for institutional identity and <a href=\"/privacy\">Privacy notice</a> for the website data boundary.</p>"
      }
    ]
  }
};
