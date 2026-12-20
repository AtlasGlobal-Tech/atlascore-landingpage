import {cp,mkdir,readFile,rm,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {build as viteBuild} from 'vite';
import {pages} from '../src/pages.js';
async function build(){
 const home=await readFile('index.html','utf8'),header=home.slice(home.indexOf('<body>')+6,home.indexOf('<main')),footer=home.slice(home.indexOf('<footer'));
 const url=new URL(process.env.SITE_ORIGIN||'https://atlascore.digital');
 if(url.protocol!=='https:'||url.pathname!=='/'||url.search||url.hash||url.username||url.password)throw new Error('SITE_ORIGIN must be an HTTPS origin');
 await rm('dist',{recursive:true,force:true});
 await mkdir('dist/src',{recursive:true});
 function head(title,description,path){return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} — AtlasCore</title><meta name="description" content="${description}"><meta name="theme-color" content="#09121F"><meta name="referrer" content="no-referrer"><link rel="canonical" href="${url.origin}${path}"><meta property="og:title" content="${title} — AtlasCore"><meta property="og:description" content="${description}"><meta property="og:type" content="website"><meta property="og:url" content="${url.origin}${path}"><link rel="icon" href="/src/mark.svg" type="image/svg+xml"><link rel="stylesheet" href="/src/style.css"><link rel="stylesheet" href="/src/identity.css"><script src="/src/main.js" defer></script></head>`;}
 await writeFile('dist/index.html',home.replace('</head>',`<link rel="canonical" href="${url.origin}/"><meta property="og:url" content="${url.origin}/"></head>`));
 for(const file of ['style.css','main.js','mark.svg','experience.css','react-bits-motion.js','react-bits-LICENSE.txt','living-experience.css','living-scene.js','threads-motion.js','threads-shaders.js','identity.css','team.css','team.js'])await cp(`src/${file}`,`dist/src/${file}`);
 await cp("src/motion","dist/src/motion",{recursive:true});
 const originalTubes=await readFile(new URL('../node_modules/threejs-components/build/cursors/tubes1.min.js',import.meta.url));
 if(createHash('sha256').update(originalTubes).digest('hex')!=='ff5885f4ef6b05855407f008f96c58d121cef683bba23051cf7bc153299ca241')throw new Error('The locked Tubes asset differs from the verified Atlas source');
 await writeFile('dist/src/motion/tubes1.min.js',originalTubes);
 await cp("src/assets","dist/src/assets",{recursive:true});
 for(const [slug,page]of Object.entries(pages)){
  const nav=page.sections.map(s=>`<a href="#${s.id}">${s.title.replace(/\.$/,'')}</a>`).join('');
  const content=page.sections.map(s=>`<section id="${s.id}"><h2>${s.title}</h2>${s.html}</section>`).join('');
  const top=header.replace(new RegExp(`href="/${slug}"`,'g'),`href="/${slug}" aria-current="page"`);
  const body=`<main id="main"><section class="subpage-hero shell"><div class="breadcrumbs"><a href="/">AtlasCore</a><span>/</span><span>${page.title}</span></div><p class="eyebrow">ATLASCORE / ${page.title.toUpperCase()}</p><h1>${page.heading}</h1><p class="lead">${page.lead}</p></section><div class="shell article-layout"><nav class="article-nav" aria-label="On this page">${nav}</nav><article class="article-content">${content}<div class="route-cta"><p>Private data stream orchestration, watch-only telemetry and policy-bound agentic infrastructure.</p><a href="/architecture">Explore the architecture</a></div></article></div></main>`;
  await mkdir(`dist/${slug}`,{recursive:true});await writeFile(`dist/${slug}/index.html`,head(page.title,page.description,`/${slug}`)+`<body>${top}${body}${footer}`);
 }
 const team=await readFile('src/team.html','utf8');
 await mkdir('dist/team',{recursive:true});
 const teamHead=head('Team','Meet the virtual personalities of AtlasCore: communication, intelligence and client experience.','/team').replace('</head>','<link rel="stylesheet" href="/src/team.css"><link rel="stylesheet" href="/src/team-runtime/team-lanyard.css"><script type="module" src="/src/team.js"></script></head>');
 await writeFile('dist/team/index.html',teamHead+'<body>'+header.replaceAll('href="/team"','href="/team" aria-current="page"')+team+footer);
 await viteBuild({configFile:false,publicDir:false,define:{'process.env.NODE_ENV':JSON.stringify('production')},build:{target:'es2022',outDir:'dist/src/team-runtime',emptyOutDir:true,lib:{entry:'src/team-runtime-source/entry.jsx',formats:['es'],fileName:()=> 'team-lanyard.js',cssFileName:'team-lanyard'},minify:true,cssCodeSplit:false}});
 await writeFile('dist/404.html',head('Page not found','The requested institutional page could not be found.','/404')+`<body>${header}<main id="main" class="shell subpage-hero"><p class="eyebrow">PAGE NOT FOUND</p><h1>Back to<br><span>the core.</span></h1><p class="lead">The page you requested is not available.</p><a class="button" href="/">Return to AtlasCore</a></main>${footer}`);
 await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${url.origin}/sitemap.xml\n`);
 await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/','/team',...Object.keys(pages).map(x=>'/'+x)].map(path=>`<url><loc>${url.origin}${path}</loc></url>`).join('')}</urlset>`);
 console.log('Built 9 institutional pages, 404, local assets and search metadata in dist/');
}
await build();



