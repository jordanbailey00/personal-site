import { readFile, writeFile, mkdir, cp, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { profile, projects, photos, messageEndpoint } from '../content/site.mjs';
import { renderCV } from './cv.mjs';
import { writingPages, writingList } from './writing.mjs';
import { appearanceControls } from './appearance.mjs';
import { bookList, softwareList, recommendationSections } from './recommendations.mjs';
import { messagePage, validateMessages } from './messages.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = path.join(root, 'dist');
const domain = 'https://www.jordanbailey.dev';
// The copy on Vercel sends messages to its own /api/messages, which
// vercel.json forwards to the inbox, so visitors never leave vercel.app.
const formEndpoint = process.env.VERCEL ? '/api/messages' : messageEndpoint;
const year = new Date().getUTCFullYear();
// Changed stylesheets and behavior scripts get new URLs to avoid stale
// GitHub Pages caches after deployment. A script's version also covers the
// local modules it imports, whose import URLs are versioned in the output.
// Static (from './x.js') and dynamic (import('./x.js')) local module imports.
const MODULE_IMPORT = /(from |import\()'\.\/([\w-]+\.js)'/g;
const localImports = source => [...source.toString().matchAll(MODULE_IMPORT)].map(match => match[2]);
const assetVersions = Object.fromEntries(await Promise.all(
  ['style.css', 'cv.css', 'writing.css', 'callouts.css', 'lander.css', 'messages.css', 'theme.js', 'supernova.js', 'starfield.js', 'writing.js', 'lander.js', 'space-targets.js', 'guns.js', 'lander-sound.js', 'messages.js', 'home.js'].map(async name => {
    const source = await readFile(path.join(root, 'assets', name));
    const hash = createHash('sha256').update(source);
    for (const dependency of localImports(source)) hash.update(await readFile(path.join(root, 'assets', dependency)));
    return [name, hash.digest('hex').slice(0, 12)];
  }),
));
// Version CV navigation too: cached HTML can otherwise refer to an older
// palette even when the homepage already has the latest stylesheet URL.
const cvVersion = createHash('sha256').update(
  ['style.css', 'cv.css', 'theme.js'].map(name => assetVersions[name]).join(':'),
).digest('hex').slice(0, 12);
const versionLinks = html => html.replace(/(href|src)="\/assets\/([\w-]+\.(?:css|js))"/g,
  (match, attr, name) => assetVersions[name] ? `${attr}="/assets/${name}?v=${assetVersions[name]}"` : match)
  .replaceAll('href="/cv/"', `href="/cv/?v=${cvVersion}"`);
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Says who the homepage belongs to, for search engines and the web filters
// that sort sites into categories. Visitors never see it.
const personData = `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: 'Software Engineer',
  url: `${domain}/`,
  sameAs: [profile.github, profile.linkedin, profile.twitter],
}).replace(/</g, '\\u003c')}</script>`;
const icons = {
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  github: '<path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.9a3.4 3.4 0 0 0-1-2.7c3.3-.4 6.7-1.6 6.7-7.3A5.7 5.7 0 0 0 19.2 3.5 5.3 5.3 0 0 0 19.1 0S17.8-.4 15 1.5a14 14 0 0 0-7 0C5.2-.4 3.9 0 3.9 0a5.3 5.3 0 0 0-.1 3.5A5.7 5.7 0 0 0 2.3 7.4c0 5.7 3.4 6.9 6.7 7.3a3.4 3.4 0 0 0-1 2.7v3.9" transform="translate(1 1) scale(.95)"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7M7 7v.01M11 17v-7m0 3a3 3 0 0 1 6 0v4"/>',
  x: '<path d="M4 4h4l12 16h-4L4 4Zm16 0L4 20"/>',
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18"/>',
  project: '<path d="M14 3h7v7m0-7L10 14m0-10H4v16h16v-6"/>',
  arrow: '<path d="m10 5-7 7 7 7M3 12h18"/>',
  play: '<path d="m8 4 12 8-12 8V4Z"/>',
  home: '<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3V10Z"/>',
  pdf: '<path d="M14 2H5v20h14V7l-5-5Zm0 0v5h5M8 12h8M8 16h6"/>',
  message: '<path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2Z"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
// The homepage's way to the message page, under the social links.
const messageLink = `<a class="message-link" href="/message/">${icon('message')}message me</a>`;
const socials = () => `<nav class="social" aria-label="Social links and appearance"><a class="cv-icon" href="/cv/" aria-label="CV" title="Curriculum vitae">CV</a>${[['Email', `mailto:${profile.email}`, 'mail'], ['GitHub', profile.github, 'github'], ['LinkedIn', profile.linkedin, 'linkedin'], ['X / Twitter', profile.twitter, 'x']].map(([label, href, symbol]) => `<a href="${href}" aria-label="${label}" title="${label}">${icon(symbol)}</a>`).join('')}${appearanceControls()}</nav>`;
// Projects without a repo are private, so their address uses the slug.
const projectPath = project => `/projects/jordanbailey00/${project.repo ?? project.slug}/`;
const project = slug => projects.find(each => each.slug === slug);
// Design credits: the homepage's is Aeree Cho's, the message page's Max Bittker's.
const CREDITS = { '/message/': ['https://maxbittker.com/questions/', 'Max Bittker'] };
const footer = pathname => {
  const credit = CREDITS[pathname];
  return `<footer class="footer"><span>© ${year} Jordan Bailey</span><a href="/cv/">CV</a><a href="/writing/">Writing</a><a href="/learning/">Learning</a>${credit ? `<a href="${credit[0]}">Design inspired by ${credit[1]}</a>` : ''}</footer>`;
};
const intro = `<p>I work on the infrastructure team at PayPal. Previously, I worked at PayPal AI and Venmo. I'm also getting my MSCS from Georgia Tech, specializing in computing systems.</p><p>I really love games, reinforcement learning, and tooling. Weird combination of interests, I know. You'll find that a lot of my projects and contributions reflect this :)</p><p>Feel free to <a href="/message/">message me</a>, read some of my <a href="/writing/">writing</a>, or play the rocket game in the bottom corner of your screen. My hiscore is 2300 (the laser is OP).</p>`;
const projectLinks = (project, includeArticle = true) => `<div class="project-links">${includeArticle ? `<a href="${projectPath(project)}">${icon('project')} Project</a>` : ''}${project.demo ? `<a href="${project.demo}">${icon('play')} ${project.demoLabel ?? 'Play'}</a>` : ''}${project.repo ? `<a href="${profile.github}/${project.repo}">${icon('code')} Code</a>` : ''}</div>`;
const projectRows = () => `<div class="project-list">${projects.map(p => `<article class="project"><a class="project-image" href="${projectPath(p)}" aria-label="Read about ${escape(p.title)}"><img src="/assets/${p.image}" alt="${escape(p.alt)}" width="486" height="243" loading="lazy" decoding="async"></a><div><div class="project-meta"><span class="tag">${p.category}</span>${p.badge ? `<span class="badge" title="${escape(p.note)}">${p.badge}</span>` : ''}</div><h3 class="project-title"><a href="${projectPath(p)}">${p.title}</a></h3><p class="project-description">${p.description}</p>${projectLinks(p)}</div></article>`).join('')}</div>`;
const photoGrid = () => `<ul class="photo-grid">${photos.map(photo => `<li><figure><img src="/photos/${escape(photo.file)}" alt="${escape(photo.alt)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async">${photo.caption ? `<figcaption>${escape(photo.caption)}</figcaption>` : ''}</figure></li>`).join('')}</ul>`;
// The homepage shows one collection at a time under the intro, chosen with tabs (assets/home.js).
// Each panel's id is its tab's address, so /#writing opens Writing. Without JavaScript every panel shows.
const homeTabs = () => {
  const tabs = [
    ['projects', 'Projects', `${projectRows()}<a class="more-link" href="${profile.github}?tab=repositories">More on GitHub ↗</a>`],
    ['writing', 'Writing', `${writingList({ escape, limit: 5 })}<a class="more-link" href="/writing/">All writing →</a>`],
    ['books', 'Books', `<p class="section-intro">A few favorites from my bookshelf.</p>${bookList({ escape })}`],
    ...(photos.length ? [['photos', 'Photos', photoGrid()]] : []),
    ['software', 'Cool software', `<p class="section-intro">Tools and projects I like.</p>${softwareList({ escape })}`],
  ];
  return `<section class="hub" aria-label="Browse"><nav class="hub-tabs" role="tablist" aria-label="Sections">${tabs.map(([key, label], index) => `<a class="hub-tab" href="#${key}" id="tab-${key}" role="tab" aria-controls="${key}" aria-selected="${index === 0}"${index ? ' tabindex="-1"' : ''}>${label}</a>`).join('')}<span class="hub-indicator" aria-hidden="true"></span></nav>`
    + tabs.map(([key, , content], index) => `<div class="hub-panel" id="${key}" role="tabpanel" aria-labelledby="tab-${key}"${index ? ' hidden' : ''}>${content}</div>`).join('') + '</section>';
};
function document(title, description, pathname, body, options = {}) {
  const writing = pathname.startsWith('/writing/');
  const reader = writing && pathname !== '/writing/';
  // Subpages share a compact back-link / appearance toolbar.
  if (pathname !== '/' || title.startsWith('Page not found')) {
    body = body.replace(/<a class="back-link"[^>]*>.*?<\/a>/, link => `<div class="page-tools">${link}${appearanceControls()}</div>`);
  }
  return versionLinks(`<!doctype html>
<html lang="en"${reader ? ' data-page="writing" class="no-writing-js contents-hidden"' : ''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#000000"><title>${escape(title)}</title><meta name="description" content="${escape(description)}"><link rel="canonical" href="${domain}${pathname}">${options.noindex ? '<meta name="robots" content="noindex,follow">' : ''}<meta property="og:type" content="${options.article ? 'article' : 'website'}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${domain}${pathname}"><meta property="og:image" content="${domain}/assets/jordan.jpg"><meta name="twitter:card" content="summary">${options.person ? personData : ''}<link rel="icon" href="/favicon.png" type="image/png"><script src="/assets/theme.js"></script><script type="module" src="/assets/supernova.js"></script><link rel="modulepreload" href="/assets/starfield.js"><link rel="stylesheet" href="/assets/style.css">${pathname === "/cv/" ? '<link rel="stylesheet" href="/assets/cv.css">' : ""}${writing ? '<link rel="stylesheet" href="/assets/writing.css">' : ''}<link rel="stylesheet" href="/assets/callouts.css">${options.lander ? '<link rel="stylesheet" href="/assets/lander.css"><script type="module" src="/assets/lander.js"></script>' : ''}${options.home ? '<script type="module" src="/assets/home.js"></script><noscript><style>.hub-panel[hidden]{display:block}</style></noscript>' : ''}${options.messages ? '<link rel="stylesheet" href="/assets/messages.css"><script type="module" src="/assets/messages.js"></script>' : ''}<link rel="preload" href="/assets/fonts/akzidenz-bold.otf" as="font" type="font/otf" crossorigin><link rel="preload" href="/assets/fonts/ubuntu-sans-variable.woff2" as="font" type="font/woff2" crossorigin>${reader ? '<script src="/assets/writing.js" defer></script>' : ''}</head><body${reader ? ' class="writing-site"' : ''}><a class="skip-link" href="#main">Skip to content</a>${body}${pathname === "/cv/" || reader ? "" : footer(title.startsWith('Page not found') ? '' : pathname)}</body></html>\n`);
}
const pages = new Map();
const noindexPages = new Set();
for (const page of await writingPages({ root, escape, appearanceControls })) {
  pages.set(page.pathname, document(page.title, page.description, page.pathname, page.body, page));
  if (page.noindex) noindexPages.add(page.pathname);
}
const cv = JSON.parse(await readFile(path.join(root, 'content/cv.json'), 'utf8'));
// Answered messages Jordan chose to publish (written by the reply tool).
const messages = JSON.parse(await readFile(path.join(root, 'content/messages.json'), 'utf8'));
validateMessages(messages);
pages.set('/cv/', document('CV | Jordan Bailey', 'Jordan Bailey’s curriculum vitae: education, experience, honors, teaching, and technology skills.', '/cv/', renderCV(cv, { escape, icon, appearanceControls })));
pages.set('/', document('Jordan Bailey | Software Engineer', 'Software engineer and MSCS student at Georgia Tech. Reinforcement learning, simulations, and games.', '/', `<main id="main" class="contents"><section aria-labelledby="name"><header class="top"><div class="identity"><img class="portrait" src="/assets/jordan.jpg" alt="Jordan Bailey" width="120" height="120" fetchpriority="high"><div><h1 id="name" class="name">Jordan Bailey</h1></div></div>${socials()}${messageLink}</header><div class="info">${intro}</div></section>${homeTabs()}</main>`, { lander: true, home: true, person: true }));
pages.set('/message/', document('message me | Jordan Bailey', 'Say hello, ask Jordan a question, or draw something. Answered messages appear here for everyone to read.', '/message/', messagePage({ escape, messages, endpoint: formEndpoint, email: profile.email, back: icon('arrow') }), { messages: true }));
for (const project of projects) {
  const article = await readFile(path.join(root, 'content', `${project.slug}.html`), 'utf8');
  const pathname = projectPath(project);
  pages.set(pathname, document(`${project.title} | Jordan Bailey`, project.description, pathname, `<main class="page" id="main"><a class="back-link" href="/#projects">${icon('arrow')} Back to Home</a><h1 class="page-title">${project.title}</h1><p class="page-subtitle">${project.detail}</p>${project.repo || project.demo ? `<div class="page-links">${projectLinks(project, false)}</div>` : ''}<figure><img class="cover" src="/assets/${project.image}" alt="${escape(project.alt)}" width="1000" height="500"><figcaption class="cover-caption">${project.tools}</figcaption></figure><article class="prose">${article}</article><nav class="article-end" aria-label="Article navigation"><a href="/#projects">← All projects</a>${project.repo ? `<a href="${profile.github}/${project.repo}">View source on GitHub ↗</a>` : ''}</nav></main>`));
}
function simple(pathname, title, description, content) {
  pages.set(pathname, document(`${title} | Jordan Bailey`, description, pathname, `<main class="page simple-page" id="main"><a class="back-link" href="/">${icon('arrow')} Back to Home</a><h1 class="page-title">${title}</h1><p class="page-subtitle">${description}</p><div class="prose">${content}</div></main>`));
}
simple('/about/', 'About', 'Software engineer · MSCS student at Georgia Tech', intro + '<h2>What I work with</h2><p>C, C++, Python, TypeScript, and Kotlin. My interests include PyTorch, JAX, PufferLib, CUDA, Raylib, React, and the systems behind fast, reliable simulations.</p><p><a href="/#projects">Explore my projects →</a></p>');
simple('/contact/', 'Get in touch', 'Feel free to reach out anytime.', `<p><a href="mailto:${profile.email}">${profile.email}</a></p><p><a href="${profile.github}">GitHub</a> · <a href="${profile.linkedin}">LinkedIn</a> · <a href="${profile.twitter}">X / Twitter</a></p><p><a href="/message/">Send me a message or a drawing →</a></p>`);
pages.set('/learning/', document('Learning recommendations | Jordan Bailey', 'Books and software I like, from operating systems and machine learning to tools for building things.', '/learning/', `<main class="page recommendations-page" id="main"><a class="back-link" href="/">${icon('arrow')} Back to Home</a><h1 class="page-title">Learning recommendations</h1><p class="page-subtitle">Books and software I like.</p><div class="recommendations-sections">${recommendationSections({ escape })}</div></main>`));
simple('/projects/', 'Projects', 'Games, simulations, reinforcement learning, and a bit of math.', projectRows());

// Remove only this generator's output; never touch either version's source.
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(path.join(root, 'assets'), path.join(out, 'assets'), { recursive: true });
for (const name of Object.keys(assetVersions).filter(name => name.endsWith('.js'))) {
  const file = path.join(out, 'assets', name);
  const source = await readFile(file, 'utf8');
  const versioned = source.replace(MODULE_IMPORT, (match, lead, dependency) => assetVersions[dependency] ? `${lead}'./${dependency}?v=${assetVersions[dependency]}'` : match);
  if (versioned !== source) await writeFile(file, versioned);
}
await cp(path.join(root, 'public'), out, { recursive: true });
for (const [pathname, html] of pages) {
  const directory = path.join(out, pathname);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), html);
  // Preserve the original Next.js static export's .html URLs too.
  if (pathname !== '/') await writeFile(path.join(out, `${pathname.slice(0, -1)}.html`), html);
}
// The original site used both capitalizations of this project route.
for (const suffix of ['', '.html']) {
  const destination = path.join(out, 'projects/jordanbailey00', `FightCaves-RL${suffix}`);
  if (!suffix) await mkdir(destination, { recursive: true });
  await writeFile(suffix ? destination : path.join(destination, 'index.html'), pages.get('/projects/jordanbailey00/fight-caves-rl/'));
}
await writeFile(path.join(out, '404.html'), document('Page not found | Jordan Bailey', 'This page could not be found.', '/', '<main class="page simple-page" id="main"><a class="back-link" href="/">← Back to Home</a><h1 class="page-title">Page not found</h1><p>This address may have changed. You can find my work on the <a href="/">home page</a>.</p></main>'));
await writeFile(path.join(out, 'CNAME'), 'www.jordanbailey.dev\n');
await writeFile(path.join(out, '.nojekyll'), '');
await writeFile(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`);
await writeFile(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...pages.keys()].filter(url => !noindexPages.has(url)).map(url => `<url><loc>${domain}${url}</loc></url>`).join('')}</urlset>\n`);
console.log(`Built ${pages.size} pages and legacy URL aliases in ${out}`);
