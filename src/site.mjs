import { readFile } from 'node:fs/promises';
import { collections } from './guides.mjs';

const root = '/';
const apps = {
  researcher: 'https://eduthemes-abepark.web.app/',
  participant: 'https://eduthemes-participant-abepark.web.app/'
};
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const format = (value) => escape(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const collectionUrl = (id) => `${root}${id}/`;
const guideUrl = (id, guide) => `${collectionUrl(id)}${guide}.html`;
const allGuides = collections.flatMap((collection) => collection.groups.flatMap((group) => group.guides.map((guide) => ({...guide, collection, group:group.title, url:guideUrl(collection.id, guide.id)}))));
const guideMap = new Map(allGuides.map((guide) => [`${guide.collection.id}/${guide.id}`, guide]));
const lookup = (id, defaultCollection) => {
  const resolved = guideMap.get(id.includes('/') ? id : `${defaultCollection}/${id}`);
  if (!resolved) throw new Error(`Unknown help guide ${id}`);
  return resolved;
};

function layout(title, description, main, current, script = '') {
  return `<!doctype html>
<html lang="en" data-ui="shadcn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)} | EduThemes Help</title><meta name="description" content="${escape(description)}"><meta name="referrer" content="no-referrer">
<link rel="icon" href="/eduthemes-mark.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;450;500;550;600;650;700&amp;display=swap"><link rel="stylesheet" href="${root}help.css">${script}</head>
<body><a class="skip" href="#main">Skip to content</a>
<header class="topbar"><div class="shell topbar-inner"><a class="brand" href="${root}"><img src="/eduthemes-mark.svg" width="28" height="28" alt=""><span>EduThemes<span class="brand-period">.</span></span><span class="brand-help">Help center</span></a>
<nav class="audiences" aria-label="Help topics">${collections.map(({id,label}) => `<a data-slot="button" data-variant="ghost" data-size="auto" href="${collectionUrl(id)}"${current === id ? ' aria-current="true"' : ''}>${label}</a>`).join('')}</nav></div></header>
${main}<footer class="footer"><div class="shell footer-inner"><a href="${root}">EduThemes Help</a><nav aria-label="EduThemes apps"><a href="${apps.researcher}">Researcher workspace</a><a href="${apps.participant}">Participant portal</a></nav></div></footer></body></html>`;
}

function breadcrumbs(collection, guide) {
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="${root}">Help center</a></li><li>${guide ? `<a href="${collectionUrl(collection.id)}">${collection.label}</a>` : `<span aria-current="page">${collection.label}</span>`}</li>${guide ? `<li><span aria-current="page">${escape(guide.title)}</span></li>` : ''}</ol></nav>`;
}

function cards(guides) {
  return `<ul class="guide-list">${guides.map((guide) => `<li><a class="guide-card" data-slot="card" href="${guide.url}"><strong>${escape(guide.title)}</strong><span>${escape(guide.summary)}</span></a></li>`).join('')}</ul>`;
}

function homePage() {
  const description = 'Step-by-step guides for running and joining EduThemes studies.';
  return layout('Help center', description, `<main id="main" class="shell home" tabindex="-1">
<section class="hero" aria-labelledby="page-title"><h1 id="page-title">How can we help?</h1><p>${description}</p>
<form class="search" data-slot="card" role="search" action="${root}" method="get" hidden><label class="sr-only" for="help-search">Search help guides</label><input type="search" data-slot="input" id="help-search" name="q" placeholder="Search guides, e.g. consent or codebook"><button type="submit" data-slot="button" data-variant="default" data-size="auto">Search</button></form></section>
<section id="search-results" aria-labelledby="results-title" hidden><div class="section-heading"><h2 id="results-title">Search results</h2><a href="${root}">Clear search</a></div><p id="result-status" role="status"></p><ul id="result-list" class="guide-list"></ul></section>
<div id="browse"><section aria-labelledby="browse-title"><h2 id="browse-title">Browse by role</h2><div class="collection-grid">${collections.map(({id,label,description,groups}) => `<a class="role-card" data-slot="card" href="${collectionUrl(id)}"><div class="role-card-title"><strong>${label}</strong><span class="role-label" data-slot="badge">${groups.reduce((count, group) => count + group.guides.length, 0)} guides</span></div><span>${description}</span></a>`).join('')}</div></section>
<section aria-labelledby="popular-title"><h2 id="popular-title">Start here</h2>${cards(['researcher/create-study','participant/join-a-study','researcher/import-responses','participant/return-to-study'].map((id) => lookup(id)))}</section></div></main>`, null, `<script type="module" src="${root}search.js"></script>`);
}

function collectionPage(collection) {
  return layout(collection.label, collection.description, `<main class="shell collection-page" id="main" tabindex="-1">${breadcrumbs(collection)}
<div class="collection-hero"><h1>Help for ${collection.label.toLowerCase()}</h1><p>${collection.description}</p></div>
${collection.groups.map(({title,guides}) => `<section><h2>${escape(title)}</h2>${cards(guides.map(({id}) => lookup(id, collection.id)))}</section>`).join('')}</main>`, collection.id);
}

function guidePage({ collection, group, id, title, summary, sections, related }) {
  const navigation = collection.groups.map(({title, guides}) => `<div class="guide-group"><p>${escape(title)}</p><ul>${guides.map((item) => `<li><a href="${guideUrl(collection.id, item.id)}"${item.id === id ? ' aria-current="page"' : ''}>${escape(item.title)}</a></li>`).join('')}</ul></div>`).join('');
  const toc = `<ol>${sections.map(({id,title}) => `<li><a href="#${id}">${escape(title)}</a></li>`).join('')}</ol>`;
  return layout(title, summary, `<main id="main" class="shell article-page" tabindex="-1">${breadcrumbs(collection, {title})}<div class="article-grid">
<aside class="guide-sidebar"><nav class="guide-menu-desktop" aria-label="${collection.label} guides">${navigation}</nav><details class="guide-menu" data-slot="card"><summary>All ${collection.id} guides</summary><nav aria-label="${collection.label} guides">${navigation}</nav></details></aside>
<article class="article" data-slot="card"><header class="article-header"><p class="eyebrow">${escape(group)}</p><h1>${escape(title)}</h1><p class="lede">${escape(summary)}</p></header>
<nav class="inline-toc" aria-label="On this page"><p>On this page</p>${toc}</nav>
${sections.map(({id,title,body}) => `<section id="${id}" class="article-section"><h2>${escape(title)}</h2>${body.map((item) => Array.isArray(item) ? `<ol>${item.map((step) => `<li>${format(step)}</li>`).join('')}</ol>` : `<p>${format(item)}</p>`).join('')}</section>`).join('')}
${related.length ? `<section class="related"><h2>Related guides</h2>${cards(related.map((item) => lookup(item, collection.id)))}</section>` : ''}</article>
<aside class="article-contents"><nav aria-label="On this page"><p>On this page</p>${toc}</nav><a href="${apps[collection.id]}">Open ${collection.id === 'researcher' ? 'researcher workspace' : 'participant portal'}</a></aside></div></main>`, collection.id);
}

export async function helpAssets() {
  const searchIndex = allGuides.map(({title, summary, url, collection, group, sections}) => ({title, summary, url, audience:collection.label, text:[group, ...sections.flatMap((section) => [section.title, ...section.body.flat()])].join(' ')}));
  const stylesheets = await Promise.all([
    './tokens.css',
    './components.css',
    './help.css'
  ].map((file) => readFile(new URL(file, import.meta.url), 'utf8')));
  return new Map([
    [`${root}index.html`, homePage()],
    [`${root}404.html`, layout('Guide not found', 'Find a guide in EduThemes Help.',
      `<main id="main" class="shell home" tabindex="-1"><section class="hero"><h1>Guide not found</h1><p><a href="${root}">Browse or search the Help Center</a></p></section></main>`, null)],
    ...collections.map((item) => [`${collectionUrl(item.id)}index.html`, collectionPage(item)]),
    ...allGuides.map((item) => [item.url, guidePage(item)]),
    [`${root}help.css`, stylesheets.join('\n')],
    [`${root}search.js`, await readFile(new URL('./search.js', import.meta.url), 'utf8')],
    [`${root}search-index.js`, `export default ${JSON.stringify(searchIndex)};`]
  ]);
}
