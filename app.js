const select = selector => document.querySelector(selector);
const storageKey = 'swipe-that-paper:history:v1';
const notice = select('#notice');
let papers = [];
let decisions = {};

async function start() {
  try {
    const response = await fetch(catalogUrl, {
      headers: { apikey: publishableKey },
      signal: AbortSignal.timeout(7000)
    });
    if (!response.ok) throw new Error('Catalog unavailable');
    const rows = await response.json();
    if (!Array.isArray(rows) || !rows.length || !rows.every(paper =>
      paper?.doi && paper.url?.startsWith('https://') && paper.headline &&
      Array.isArray(paper.summary) && paper.summary.length &&
      paper.summary.every(part => part?.heading && part.text)
    )) throw new Error('Invalid catalog');
    papers = rows;
    notice.hidden = true;
  } catch {
    papers = bundledPapers;
    notice.textContent = 'Using the built-in papers. Refresh to reconnect.';
  }

  loadHistory();
  window.addEventListener('storage', event => {
    if (!event.key || event.key === storageKey) loadHistory();
  });
}

function loadHistory() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
    if (!stored || typeof stored !== 'object' || Array.isArray(stored)) throw new Error();
    decisions = stored;
  } catch {
    select('article').hidden = select('footer').hidden = select('section').hidden = true;
    notice.hidden = false;
    notice.textContent = 'Couldn’t read your history. Check browser storage and refresh.';
    return;
  }
  render();
}

function render() {
  const paper = papers.find(item => !decisions[item.doi]);
  const seen = papers.filter(item => decisions[item.doi]);
  const likes = seen.filter(item => decisions[item.doi].status === 'liked').length;
  select('article').hidden = select('footer').hidden = !paper;
  select('section').hidden = !!paper;
  select('#progress').textContent = Math.min(seen.length + 1, papers.length) + ' / ' + papers.length;
  window.scrollTo(0, 0);

  if (!paper) {
    select('#result').textContent = 'You liked ' + likes + ' of ' + papers.length + ' papers.';
    select('section h2').focus();
    return;
  }

  select('#domain').textContent = paper.domain;
  select('#year').textContent = paper.year;
  select('h1').textContent = paper.headline;
  select('#illustration').hidden = !paper.art;
  if (paper.art) select('#illustration').src = paper.art;
  select('#summary').replaceChildren(...paper.summary.flatMap(({ heading: label, text }) => {
    const heading = document.createElement('h2');
    heading.textContent = label;
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    return [heading, paragraph];
  }));
  select('#basis').textContent = paper.source_basis === 'abstract'
    ? 'Original paper · Abstract-based summary' : 'Original paper · Full-text summary';
  select('a').href = paper.url;
  select('#title').textContent = paper.title;
  select('#citation').textContent = paper.authors + ' · ' + paper.journal + ' (' + paper.year + ')';
  select('h1').focus({preventScroll: true});
}

async function save(next, status) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    alert('Couldn’t save your choice. Check browser storage and try again.');
    return;
  }
  decisions = next;
  const article = select('article');
  if (!status || !article.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    render();
    return;
  }

  const buttons = document.querySelectorAll('.actions button');
  buttons.forEach(button => button.disabled = true);
  const offset = status === 'liked' ? '18%' : '-18%';
  try {
    await article.animate([
      { transform: 'translateX(0)', opacity: 1 },
      { transform: 'translateX(' + offset + ')', opacity: 0 }
    ], { duration: 160, easing: 'ease-in' }).finished;
    render();
    const incoming = article.hidden ? select('section') : article;
    await incoming.animate([
      { transform: 'translateY(8px)', opacity: 0 },
      { transform: 'translateY(0)', opacity: 1 }
    ], { duration: 160, easing: 'ease-out' }).finished;
  } catch {
    render();
  } finally {
    buttons.forEach(button => button.disabled = false);
  }
}

function decide(status) {
  const paper = papers.find(item => !decisions[item.doi]);
  if (!paper) return;
  save({ ...decisions, [paper.doi]: { status, decided_at: new Date().toISOString() } }, status);
}

select('#like').onclick = () => decide('liked');
select('#dislike').onclick = () => decide('disliked');
select('#restart').onclick = () => {
  if (confirm('Erase all likes and dislikes in this browser and start over?')) save({});
};
start();
