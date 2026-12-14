const tools = [
    { id: 'figma', name: 'FIGMA', price: 'Free', category: 'design', url: 'https://www.figma.com/' },
    { id: 'sketch', name: 'Sketch', price: 'Trial & Paid', category: 'design', url: 'https://www.sketch.com/' },
    { id: 'vscode', name: 'Visual Studio Code', price: 'Free', category: 'development', url: 'https://code.visualstudio.com/' },
    { id: 'notion', name: 'Notion', price: 'Free & Paid', category: 'productivity', url: 'https://www.notion.so/' },
    { id: 'slack', name: 'Slack', price: 'Free & Paid', category: 'productivity', url: 'https://slack.com/' },
    { id: 'invision', name: 'Invision', price: 'Free & Paid', category: 'design', url: 'https://www.invisionapp.com/' },
    { id: 'github', name: 'GitHub', price: 'Free & Paid', category: 'development', url: 'https://github.com/' },
    { id: 'trello', name: 'Trello', price: 'Free & Paid', category: 'productivity', url: 'https://trello.com/' },
    { id: 'penpot', name: 'Penpot', price: 'Free', category: 'design', url: 'https://penpot.app/' }
];

const logoShapes = {
    figma: '<path fill="#f24e1e" d="M16 12a10 10 0 0 1 10-10h10v20H26a10 10 0 0 1-10-10"/><path fill="#ff7262" d="M36 2h10a10 10 0 0 1 0 20H36z"/><path fill="#a259ff" d="M16 32a10 10 0 0 1 10-10h10v20H26a10 10 0 0 1-10-10"/><circle fill="#1abcfe" cx="46" cy="32" r="10"/><path fill="#0acf83" d="M16 52a10 10 0 0 1 10-10h10v10a10 10 0 0 1-20 0"/>',
    sketch: '<path fill="#ffad24" d="M3 25 14 8l18-4 18 4 11 17-29 34z"/><path fill="#ffd96c" d="m14 8 18 17 18-17-18-4z"/><path fill="#ffe8a4" d="M3 25h58L50 8 32 25 14 8z"/><path fill="#ef8d13" d="m3 25 29 34-12-34zm58 0L32 59l12-34z"/><path fill="#ffc342" d="m20 25 12 34 12-34z"/>',
    vscode: '<path fill="#007acc" d="M45 3 21 24 9 15l-7 7 11 10L2 42l7 7 12-9 24 21 17-7V10z"/><path fill="#1f9cf0" d="M45 3v58l17-7V10z"/><path fill="#1e252b" d="M45 20 30 32l15 12z"/>',
    notion: '<rect x="7" y="7" width="50" height="50" rx="8" fill="#d5d8da"/><path fill="#1e252b" d="m12 18 8-7 31 4 3 35-8 4-33-4z"/><rect x="17" y="18" width="31" height="32" fill="#e2e4e6"/><path d="M23 43V25h5l12 16V25h4v19h-5L27 29v14z" fill="#20262b"/>',
    slack: '<g stroke-width="10" stroke-linecap="round"><path stroke="#36c5f0" d="M9 21h14M23 7v1"/><path stroke="#2eb67d" d="M41 8v14M55 22h1"/><path stroke="#ecb22e" d="M55 42H41M41 56v-1"/><path stroke="#e01e5a" d="M23 56V42M9 42H8"/></g><g stroke-width="10" stroke-linecap="round"><path stroke="#36c5f0" d="M9 21h14"/><path stroke="#2eb67d" d="M41 8v14"/><path stroke="#ecb22e" d="M55 42H41"/><path stroke="#e01e5a" d="M23 56V42"/></g>',
    invision: '<rect x="3" y="3" width="58" height="58" rx="5" fill="#e51d60"/><text x="12" y="45" font-size="38" font-style="italic" font-family="Georgia" font-weight="bold" fill="white">in</text>',
    github: '<circle cx="32" cy="32" r="29" fill="#d5d8da"/><path fill="#1e252b" d="M32 13c-12 0-22 8-22 20 0 9 6 16 15 19v-7c-5 1-8-2-9-5l-3-3c4-1 5 4 9 4l3-1c1-3 2-4 2-4-9-1-12-5-12-11 0-3 1-5 3-7l-1-7 8 4a27 27 0 0 1 14 0l8-4-1 7c2 2 3 4 3 7 0 6-3 10-12 11 2 2 2 4 2 8v8c9-3 15-10 15-19 0-12-10-20-22-20z"/>',
    trello: '<rect x="4" y="4" width="56" height="56" rx="10" fill="#0079bf"/><rect x="13" y="13" width="15" height="36" rx="3" fill="white"/><rect x="36" y="13" width="15" height="25" rx="3" fill="white"/>',
    penpot: '<path fill="#7df2bd" d="m32 2 29 17v26L32 62 3 45V19z"/><path fill="#1e252b" d="m32 12 18 11v18L32 52 14 41V23zm0 8-11 7v10l11 7 11-7V27z"/>'
};

const grid = document.querySelector('.tools__grid');
const status = document.querySelector('.tools__status');
const search = document.querySelector('.search');
const searchInput = document.querySelector('.search__input');
const more = document.querySelector('.tools__more');
const reset = document.querySelector('.tools__reset');
const categoryMenu = document.querySelector('.categories__menu');
const categoryToggle = document.querySelector('.categories__toggle');
const storageKey = 'antools-collections';
let filter = 'all';
let query = '';
let visible = 6;
let collection = false;

function readCollection() {
    try { return JSON.parse(localStorage.getItem(storageKey)) || {}; }
    catch { return {}; }
}

let marks = readCollection();
function isMarked(id, kind) { return Boolean(marks[id]?.[kind]); }
function toggleMark(id, kind) {
    marks[id] = { ...marks[id], [kind]: !isMarked(id, kind) };
    try { localStorage.setItem(storageKey, JSON.stringify(marks)); } catch {}
    renderTools();
}

const heart = '<path fill="currentColor" d="M12 21 3.8 13A5.5 5.5 0 0 1 12 5.7 5.5 5.5 0 0 1 20.2 13z"/>';
const folder = '<path d="M3 6h7l2 3h9v12H3z M12 11v7m-3-3h6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>';
function actionButton(tool, kind, icon, label) {
    const active = isMarked(tool.id, kind);
    return `<button type="button" class="tool-card__action${active ? ' tool-card__action_active' : ''}" data-kind="${kind}" data-id="${tool.id}" aria-label="${label} ${tool.name}" aria-pressed="${active}"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg></button>`;
}
function toolCard(tool) {
    return `<article class="tool-card${tool.id === 'sketch' ? ' tool-card_featured' : ''}">
      <div class="tool-card__head"><div class="tool-card__logo"><svg viewBox="0 0 64 64" aria-hidden="true">${logoShapes[tool.id]}</svg></div>
      <div><h3 class="tool-card__name">${tool.name}</h3><p class="tool-card__price">${tool.price}</p></div></div>
      <p class="tool-card__description">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      <div class="tool-card__actions">${actionButton(tool, 'favorite', heart, 'Favorite')}${actionButton(tool, 'saved', folder, 'Save')}<a class="tool-card__visit" href="${tool.url}" target="_blank" rel="noopener noreferrer">Visit</a></div>
    </article>`;
}
function matchingTools() {
    return tools.filter(tool => (filter === 'all' || tool.category === filter) &&
        (!query || `${tool.name} ${tool.category}`.toLowerCase().includes(query)) &&
        (!collection || isMarked(tool.id, 'favorite') || isMarked(tool.id, 'saved')));
}
function renderTools() {
    const matches = matchingTools();
    grid.innerHTML = matches.slice(0, visible).map(toolCard).join('');
    more.hidden = matches.length <= visible;
    reset.hidden = !query && filter === 'all' && !collection;
    status.hidden = !collection && !query && filter === 'all' && matches.length > 0;
    status.textContent = matches.length ? `${collection ? 'My Collections · ' : ''}${matches.length} tool(s) found` : 'No tools found.';
}
function scrollToTools() { document.querySelector('#tools').scrollIntoView({ behavior: 'smooth' }); }
function resetView() { filter = 'all'; query = ''; collection = false; visible = 6; searchInput.value = ''; renderTools(); }
search.addEventListener('submit', event => {
    event.preventDefault(); query = searchInput.value.trim().toLowerCase(); filter = 'all'; collection = false; visible = 6; renderTools(); scrollToTools();
});
more.addEventListener('click', () => { visible += 6; renderTools(); });
reset.addEventListener('click', resetView);
grid.addEventListener('click', event => {
    const button = event.target.closest('[data-kind]');
    if (button) toggleMark(button.dataset.id, button.dataset.kind);
});
categoryToggle.addEventListener('click', () => {
    categoryMenu.hidden = !categoryMenu.hidden; categoryToggle.setAttribute('aria-expanded', String(!categoryMenu.hidden));
});
categoryMenu.addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    resetView(); filter = button.dataset.category; categoryMenu.hidden = true;
    categoryToggle.setAttribute('aria-expanded', 'false'); renderTools(); scrollToTools();
});
document.querySelector('.header__collection').addEventListener('click', () => {
    resetView(); collection = true; renderTools(); scrollToTools();
});
document.querySelectorAll('[data-account]').forEach(button => button.addEventListener('click', () => {
    document.querySelector('.account__title').textContent = button.dataset.account;
    document.querySelector('.account').showModal();
}));
document.addEventListener('click', event => {
    if (!event.target.closest('.categories')) { categoryMenu.hidden = true; categoryToggle.setAttribute('aria-expanded', 'false'); }
});
renderTools();
