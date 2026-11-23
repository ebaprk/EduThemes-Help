import guides from './search-index.js';

const form = document.querySelector('.search');
const input = document.querySelector('#help-search');
const results = document.querySelector('#search-results');
const list = document.querySelector('#result-list');
const browse = document.querySelector('#browse');
const status = document.querySelector('#result-status');
const normalize = (value) => value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '');
const index = guides.map((guide) => ({ ...guide, titleText: normalize(guide.title), summaryText: normalize(guide.summary), fullText: normalize(`${guide.audience} ${guide.text}`) }));

function render(query) {
  const terms = normalize(query).match(/[\p{L}\p{N}]+/gu) || [];
  results.hidden = !terms.length;
  browse.hidden = Boolean(terms.length);
  list.replaceChildren();
  if (!terms.length) { status.textContent = ''; return; }
  const matches = index.map((guide) => {
    const scores = terms.map((term) => guide.titleText.includes(term) ? 6 : guide.summaryText.includes(term) ? 3 : Number(guide.fullText.includes(term)));
    return { guide, score: scores.every(Boolean) ? scores.reduce((total, score) => total + score, 0) : 0 };
  }).filter(({score}) => score > 0).sort((a,b) => b.score - a.score);
  status.textContent = matches.length ? `${matches.length} ${matches.length === 1 ? 'guide' : 'guides'} found` : 'No guides found. Try a shorter search or browse by role.';
  for (const {guide} of matches) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.className = 'guide-card';
    link.dataset.slot = 'card';
    link.href = guide.url;
    const audience = document.createElement('small');
    audience.textContent = guide.audience;
    const title = document.createElement('strong');
    title.textContent = guide.title;
    const summary = document.createElement('span');
    summary.textContent = guide.summary;
    link.append(audience, title, summary);
    item.append(link);
    list.append(item);
  }
}

function restoreSearch() {
  input.value = new URLSearchParams(location.search).get('q') || '';
  render(input.value);
}
form.hidden = false;
restoreSearch();
window.addEventListener('popstate', restoreSearch);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const url = new URL(location.href);
  const query = input.value.trim();
  if (query) url.searchParams.set('q', query);
  else url.searchParams.delete('q');
  if (url.href !== location.href) history.pushState(null, '', url);
  render(query);
});
