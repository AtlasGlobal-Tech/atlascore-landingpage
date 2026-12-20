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
        "html": "<p>Normalized events are scoped to the authenticated tenant. Identical replays are acknowledged; conflicting content under the same key is rejected. Memory nodes have stable tenant/type/key identities. Verification requires a scoped curator and evidence reference; attribution is not independent verification.</p><div class=\"callout\">An observation is not a settlement confirmation, payment state change or permission to execute.</div>"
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
        "html": "<p>BRAIN uses an internal ingress credential and a dedicated tenant-scoped service identity, separate from payment merchant credentials. Each operation checks explicit scopes and active identity. Tenant mismatches are rejected.</p><p>Checkout capabilities authorize one limited session view, not other tenants or BRAIN.</p>"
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
    "description": "AtlasCore corporate scope, engineering organization and institutional governance.",
    "heading": "Independent thinking.<br><span>Accountable engineering.</span>",
    "lead": "AtlasCore is an institutional engineering project focused on the infrastructure of the digital economy.",
    "sections": [
      {
        "id": "profile",
        "title": "Corporate profile.",
        "html": "<p>AtlasCore is the technology project presented under the AtlasGlobal-Tech engineering organization. Corporate registration, beneficial ownership, contracting entity, tax residence and permitted activities must be verified using current official records and supplied privately during institutional diligence.</p><dl class=\"facts\"><div><dt>TECHNOLOGY FOCUS</dt><dd>AI-native orchestration and digital asset infrastructure</dd></div><div><dt>ENGINEERING ORGANIZATION</dt><dd><a href=\"https://github.com/AtlasGlobal-Tech\">AtlasGlobal-Tech</a></dd></div></dl>"
      },
      {
        "id": "purpose",
        "title": "Build understanding without surrendering control.",
        "html": "<p>Our technical direction brings event streams, operational memory and policy evaluation into a private, modular foundation. We value explicit responsibilities, traceable decisions and evidence-backed delivery.</p><p>The intended audience includes engineering teams, software integrators, infrastructure partners and institutional reviewers assessing the technical scope of the project.</p>"
      },
      {
        "id": "scope",
        "title": "Software infrastructure. A defined scope.",
        "html": "<p>The current public offering is an institutional presentation of software and engineering. Payment processing, conversion, custody and investment services are not offered through this website. Any future financial flow must identify the actual operator, contractual counterparties, responsibilities and applicable permissions.</p><p>The current payment engine is sandbox-only. Wallet signing and live provider execution are not implemented. The planned self-custody wallet model keeps client signing keys outside the server.</p>"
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
  },
  "ecosystem": {
    "title": "Ecosystem",
    "description": "Technology core, wallet infrastructure, ramp services and independent client applications.",
    "heading": "One technology core.<br><span>Distinct responsibilities.</span>",
    "lead": "Build reusable infrastructure without merging client businesses or conflating software with financial service delivery.",
    "sections": [
      {
        "id": "core",
        "title": "Technology core.",
        "html": "<p>AtlasCore Engine and BRAIN are complementary: deterministic state transitions are independent of AI recommendations. The private Console is the intended control plane for authorized operators. The engine and BRAIN foundation are CI-tested sandbox code; the Console is a demonstration.</p>"
      },
      {
        "id": "wallet",
        "title": "AtlasWallet — owner-controlled assets.",
        "html": "<p>AtlasWallet is the planned self-hosted wallet service and user-facing product. Liquid is the initial target. The existing watch-only metadata foundation does not create or sign transactions. The target architecture separates public wallet references, sensitive viewing data and signing keys. Client seeds remain under client control.</p>"
      },
      {
        "id": "ramps",
        "title": "DePix.Center — specialized ramp integration.",
        "html": "<p>The proposed service connects PIX and DePix through eligible contracted partners. Delivery to a compatible customer-controlled Liquid wallet, including external wallets, is a target flow. No provider approval, payment availability or settlement terms are asserted here.</p>"
      },
      {
        "id": "applications",
        "title": "Independent client applications.",
        "html": "<p>PagarPix.org and DePix.Center are selected pilot concepts. PiXBrasil.org, XPAY.Expert and other applications can integrate through explicit service contracts; they retain their own product responsibilities. No shared customer database or automatic merchant entitlement is implied.</p>"
      },
      {
        "id": "future",
        "title": "Future domains.",
        "html": "<p>Agent-assisted commerce, international interoperability and asset tokenization are research and roadmap areas. Custody, investment services and regulated financial activity require distinct authorization and governance. No return, financial availability or license is promised.</p>"
      }
    ]
  },
  "partners": {
    "title": "Partners & diligence",
    "description": "Institutional integration scope, engineering evidence, onboarding and review.",
    "heading": "Connect technology.<br><span>Review the evidence.</span>",
    "lead": "An institutional entry point for prospective payment providers, digital asset infrastructure partners, integrators and reviewers.",
    "sections": [
      {
        "id": "scope",
        "title": "Scope of collaboration.",
        "html": "<p>We seek to evaluate compatible payment rails, digital asset networks, wallet technology, settlement and reconciliation interfaces. A prospective relationship is not an existing partnership, authorization or endorsement. Each integration requires a written scope and verification of permitted client segments, jurisdictions and fund flows.</p>"
      },
      {
        "id": "review",
        "title": "Due diligence materials.",
        "html": "<ul><li><a href=\"https://github.com/AtlasGlobal-Tech/.GitHub\">Institutional manifesto and public governance</a></li><li><a href=\"https://github.com/AtlasGlobal-Tech/atlascore-docs\">Architecture Bible and evidence register</a></li><li><a href=\"/architecture\">System boundaries and maturity</a></li><li><a href=\"/security\">Security and audit controls</a></li><li><a href=\"/ecosystem\">Product and service responsibilities</a></li></ul><p>Corporate identity documents, beneficial ownership, operating policies, partner contracts and sensitive evidence are exchanged only through an agreed private channel. Do not post them in public repositories.</p>"
      },
      {
        "id": "flow",
        "title": "Integration and release process.",
        "html": "<ol><li>Confirm legal entities, intended products, customer eligibility and jurisdictions.</li><li>Review the actual fund flow, wallet control, provider terms, KYC/KYB and AML responsibilities, privacy and data retention.</li><li>Agree API contract, sandbox credentials, signed event validation, idempotency and reconciliation.</li><li>Validate operational controls, recovery, support and incident handling.</li><li>Obtain explicit written release approval and documented limits before real operations.</li></ol>"
      },
      {
        "id": "boundaries",
        "title": "What is not claimed.",
        "html": "<p>No live financial processing, custody, regulated status, completed partner onboarding or external audit certification is implied by this website. Engineering tests are not regulatory approvals. This website collects no KYB files or wallet credentials.</p><div class=\"callout\">Institutional contact and secure submission channels will be supplied directly once verified. Never send private keys, credentials or customer records through public issues.</div>"
      }
    ]
  }
,
  "radar": {
  "title": "Radar",
  "description": "AtlasCore Radar discovery: financial, technological and digital infrastructure intelligence.",
  "heading": "Intelligence across<br><span>the digital economy.</span>",
  "lead": "Explore the AtlasCore Radar initiative: public-source research, financial infrastructure intelligence and editorial analysis. The AtlasCore feed is in development.",
  "sections": [
    {
      "id": "focus",
      "title": "Signals worth following.",
      "html": "<div class=\"callout\">Discovery preview. The sources below are independent services; an AtlasCore live feed has not been connected.</div><ul><li><strong>Payments &amp; regulation:</strong> payment rails, official announcements and regulatory developments.</li><li><strong>Digital assets:</strong> blockchain infrastructure and stablecoins.</li><li><strong>Technology:</strong> AI, digital infrastructure and cybersecurity.</li><li><strong>Economy:</strong> macroeconomic and market developments.</li></ul>"
    },
    {
      "id": "explore",
      "title": "Explore available intelligence tools.",
      "html": "<p>Open the independent tools in their own sites to evaluate coverage, data freshness and usability.</p><div class=\"interactive-grid pillars\"><article class=\"interactive-card\"><div class=\"card-copy\"><h3>World Monitor</h3><p>Global intelligence and its finance and technology editions.</p><a class=\"card-link\" href=\"https://worldmonitor.app/\">Global dashboard ↗</a><br><a class=\"card-link\" href=\"https://finance.worldmonitor.app/\">Finance ↗</a><br><a class=\"card-link\" href=\"https://tech.worldmonitor.app/\">Technology ↗</a></div></article><article class=\"interactive-card teal-card\"><div class=\"card-copy\"><h3>AtlasHub Radar</h3><p>Existing technology and community research project. Service availability may vary.</p><a class=\"card-link\" href=\"https://radar.atlashub.si/\">Open AtlasHub Radar ↗</a><br><a class=\"card-link\" href=\"https://github.com/AtlasHub-Si/Atlas-Radar\">Project repository ↗</a></div></article><article class=\"interactive-card warm-card\"><div class=\"card-copy\"><h3>Research tools</h3><p>Candidate sources and research connectors, evaluated independently.</p><a class=\"card-link\" href=\"https://github.com/AtlasGlobal-Tech/Agent-Reach\">Agent Reach ↗</a><br><a class=\"card-link\" href=\"https://www.gdeltproject.org/\">GDELT ↗</a><br><a class=\"card-link\" href=\"https://github.com/assafelovic/gpt-researcher\">GPT Researcher ↗</a></div></article></div>"
    },
    {
      "id": "insights",
      "title": "AtlasCore Insights.",
      "html": "<p>Planned editorial formats include daily briefings, research and explainers. Published analyses will identify original sources, timestamps and review status. The Radar is informational; observations do not authorize financial operations.</p><a class=\"button outline\" href=\"/team\">Meet the editorial team ↗</a>"
    }
  ]
}
};
