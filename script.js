const themeButton = document.querySelector('.theme-toggle');
let savedTheme;
try { savedTheme = localStorage.getItem('academic-theme'); } catch {}
function setTheme(light) {
  document.body.classList.toggle('light', light);
  themeButton.setAttribute('aria-label', `Switch to ${light ? 'dark' : 'light'} theme`);
  document.querySelector('meta[name="theme-color"]').content = light ? '#ffffff' : '#282a36';
}
setTheme(savedTheme === 'light');
themeButton.addEventListener('click', () => {
  const light = !document.body.classList.contains('light');
  setTheme(light);
  try { localStorage.setItem('academic-theme', light ? 'light' : 'dark'); } catch {}
});
document.querySelector('.portrait img').addEventListener('error', event => { event.target.hidden = true; });
document.querySelector('#year').textContent = new Date().getFullYear();
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll('nav a').forEach(link => {
      if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-15% 0px -60% 0px' });
document.querySelectorAll('section[id]').forEach(section => observer.observe(section));
const dialog = document.querySelector('#search-dialog');
const search = document.querySelector('#site-search');
const results = document.querySelector('#search-results');
const searchable = [...document.querySelectorAll('.publication, .timeline-card, .service-grid > div, .biography')];
document.querySelector('.search-toggle').addEventListener('click', () => { dialog.showModal(); search.focus(); });
document.querySelector('.search-close').addEventListener('click', () => dialog.close());
search.addEventListener('input', () => {
  results.replaceChildren();
  const query = search.value.trim().toLowerCase();
  if (!query) return;
  const matches = searchable.filter(item => item.textContent.toLowerCase().includes(query));
  matches.forEach(item => {
    const link = document.createElement('a');
    link.href = `#${item.id || item.closest('section').id}`;
    link.textContent = item.querySelector('h2,h3')?.textContent || item.querySelector('p a')?.textContent || item.textContent.trim().slice(0, 120);
    link.addEventListener('click', () => { if (item.classList.contains('publication')) setPublicationCategory('all'); dialog.close(); });
    results.append(link);
  });
  if (!matches.length) results.textContent = 'No results found.';
});

const publicationTabs = [...document.querySelectorAll('.publication-tabs [role="tab"]')];
const publicationPanel = document.querySelector('#publication-panel');
function setPublicationCategory(category) {
  publicationTabs.forEach(tab => {
    const active = tab.dataset.category === category;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  publicationPanel.setAttribute('aria-labelledby', `tab-${category}`);
  document.querySelectorAll('.publication').forEach(paper => {
    paper.hidden = category !== 'all' && !paper.dataset.categories.split(' ').includes(category);
  });
}
publicationTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => setPublicationCategory(tab.dataset.category));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % publicationTabs.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + publicationTabs.length) % publicationTabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = publicationTabs.length - 1;
    else return;
    event.preventDefault();
    publicationTabs[next].focus();
    setPublicationCategory(publicationTabs[next].dataset.category);
  });
});
