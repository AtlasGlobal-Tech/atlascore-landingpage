# Static deployment

Existing repository: AtlasGlobal-Tech/atlascore-landingpage. Node 24+, build `npm run build`, output `dist`. No dependency installation, backend credentials, paid image optimization or database required.

Canonical origin defaults to `https://atlascore.digital`; `SITE_ORIGIN` optionally sets another HTTPS origin. Metadata does not change DNS. The build emits directory indexes for `/architecture`, `/security`, `/company`, `/privacy` and `/terms`, a custom 404, robots and sitemap. Do not rewrite all paths to the homepage.

The included Vercel configuration serves `dist` with restrictive CSP and no-referrer/nosniff headers. JavaScript, CSS, SVG, WebP and MP4 are local; no inline scripts, external fonts or API requests. Local preview: `npm run dev`, http://127.0.0.1:5174.

Before public acceptance: inspect desktop/mobile layout and contrast, keyboard navigation, motion controls, FAQ disclosures and corporate facts. Confirm host-specific logging and a private contact channel. No DNS, hosting project or public deployment is performed by the build.

