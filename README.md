# AtlasCore — Institutional website

Brand: **AtlasCore**. Domain: **AtlasCore.Digital** (`https://atlascore.digital`). English institutional presentation based on the supplied BRAIN corporate brief.

Midnight/titanium/blue/teal Core identity, cinematic local media, live WebGL2 Core geometry and light field, reactive interactive cards, keyboard-accessible local policy examples, FAQ and mobile navigation. Static site with locally bundled assets; no remote fonts, trackers, wallet connection, operational API access or forms.

## Develop and verify

```sh
npm test
npm run build
npm run dev
```

Node 24+. `npm test` builds all pages and verifies local routes, references, metadata, capability scope and real HTTP delivery. `npm run dev` serves `dist` on loopback port 5174. `index.html` contains the homepage and shared shell; `src/pages.js` contains subpage content. The build emits ten pages, custom 404, local assets, robots and sitemap. `SITE_ORIGIN` optionally overrides the HTTPS canonical origin.

Routes: `/`, `/architecture`, `/security`, `/company`, `/ecosystem`, `/partners`, `/privacy`, `/terms`, `/team`, `/radar`.

Vercel: build `npm run build`, output `dist`, no backend secrets or database. DNS and hosting deployment are separate actions.

BRAIN capabilities refer to the implemented development foundation; the payment lifecycle remains sandbox. Chain connectors and real agent execution are planned. Corporate identity and contact channels require verified current records; public pages disclose only the technology project and engineering organization. See [content](docs/CONTENT.md), [deployment](docs/DEPLOYMENT.md) and [status](STATUS.md).


### Cinematic identity preview
The current motion revision adopts the A–Core approved vector identity and supplied cinematic assets. Extruded WebGL2 Core geometry, local React Bits light/spotlight effects and optional silent videos replace the legacy globe in the hero; all pages and sandbox disclosures remain. See docs/CONTENT.md. Production release is website-only; no operational financial access.


### V0.6 — Living network
The hero adds a perspective Canvas 2D star/fiber field, including a replayable depth sequence that remains animated without WebGL. A six-node conceptual portfolio explorer includes independently scoped AtlasWallet and DePiX.Center links. React Bits Threads source shaders are installed locally alongside existing LightRays and SpotlightCard adaptations, with the upstream license preserved. No new runtime dependency or external tracking.

### V0.6.1 — Virtual Team
Dedicated /team route with Diana Alves, Adrian Costa and Elisa Moreira. Static portraits and reverse sides are available without WebGL. User-activated local 3D lanyards use the supplied component and locally bundled React/Three.js. One active WebGL badge at a time; no trackers, financial access or live-agent claims.

## Canonical AtlasCore documentation
[AtlasCore Architecture Bible](https://github.com/AtlasGlobal-Tech/atlascore-docs) is the official cross-project source of truth. Read [Phase II](https://github.com/AtlasGlobal-Tech/atlascore-docs/blob/main/PHASE-II.md) and its roadmap before changes. Local executable contracts, tests and release evidence remain authoritative for the actual deployed revision; report discrepancies rather than assuming planned capabilities are live. Keep sensitive implementation details private.

### Living Core 0.7 — review candidate

Run `npm ci --ignore-scripts` before build or test. The original Tubes engine is
copied from the locked `threejs-components@0.0.30` archive and checked against
the Atlas-SI reference; the browser requests the bundle from AtlasCore, not an
external CDN. The titanium emblem responds to touch, click, or keyboard and
returns to the original mark. A still image is shown with reduced-motion,
paused motion, before renderer initialization, or if 3D is unavailable.
The header/footer use the supplied titanium lockup on every route. The earlier
vector remains in source for reference. The existing React Bits SpotlightCard
and Threads adaptations remain in the cards and ecosystem map. No provider,
account, settlement or public capability claims changed.

### Radar discovery preview
`/radar` presents the research initiative and links to independent public tools for evaluation. The native AtlasCore Radar feed is not connected; the site has no integration secrets, embedded external dashboards or financial operations. Final Radar identity and application are separate deliverables.
