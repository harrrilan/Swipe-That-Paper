const select = selector => document.querySelector(selector);
const liked = [];
let index = 0;

function render() {
  const paper = papers[index];
  select('article').hidden = select('footer').hidden = !paper;
  select('section').hidden = !!paper;
  select('#progress').textContent = Math.min(index + 1, papers.length) + ' / ' + papers.length;
  window.scrollTo(0, 0);

  if (!paper) {
    select('#result').textContent = 'You liked ' + liked.length + ' of ' + papers.length + ' papers.';
    select('section h2').focus();
    return;
  }

  select('#domain').textContent = paper.domain;
  select('#year').textContent = paper.year;
  select('h1').textContent = paper.headline;
  select('#illustration').src = paper.art;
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

select('#like').onclick = () => {
  liked.push(papers[index]);
  index++;
  render();
};
select('#dislike').onclick = () => {
  index++;
  render();
};
select('#restart').onclick = () => {
  index = 0;
  liked.length = 0;
  render();
};
render();
