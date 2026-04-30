const state = {
  view: 'grid',
  notebooks: [
    { id: crypto.randomUUID(), title: 'Cell Biology Midterm', goal: 'Exam Prep', sources: ['slides.pdf', 'chapter-1.docx'], modified: new Date().toISOString(), chat: [] },
    { id: crypto.randomUUID(), title: 'Q3 GTM Research', goal: 'Work / Professional', sources: ['market-report.pdf'], modified: new Date(Date.now() - 86400000).toISOString(), chat: [] }
  ],
  activeNotebookId: null
};

const listEl = document.getElementById('notebookList');
const usageMeter = document.getElementById('usageMeter');
const searchEl = document.getElementById('globalSearch');
const sortEl = document.getElementById('sortBy');

function renderNotebooks() {
  const query = searchEl.value.toLowerCase();
  const sorted = [...state.notebooks].sort((a, b) => {
    if (sortEl.value === 'title_asc') return a.title.localeCompare(b.title);
    if (sortEl.value === 'sources_desc') return b.sources.length - a.sources.length;
    return new Date(b.modified) - new Date(a.modified);
  });
  const notebooks = sorted.filter(n => n.title.toLowerCase().includes(query) || n.sources.some(s => s.toLowerCase().includes(query)));
  listEl.className = state.view === 'grid' ? 'notebook-grid' : 'notebook-list';
  listEl.innerHTML = notebooks.map(n => `
    <article class="card" data-id="${n.id}">
      <h4>${n.title}</h4>
      <div class="meta">
        <span class="badge">${n.goal}</span>
        <span>${n.sources.length} sources</span>
        <span>Modified ${new Date(n.modified).toLocaleDateString()}</span>
      </div>
    </article>
  `).join('');

  usageMeter.textContent = `${state.notebooks.length}/100 notebooks used`;
}

listEl.addEventListener('click', (e) => {
  const card = e.target.closest('.card');
  if (!card) return;
  openNotebook(card.dataset.id);
});

function openNotebook(id) {
  state.activeNotebookId = id;
  const notebook = state.notebooks.find(n => n.id === id);
  document.getElementById('dashboard').classList.add('hidden');
  document.getElementById('workspace').classList.remove('hidden');
  document.getElementById('activeNotebookTitle').textContent = notebook.title;
  document.getElementById('sourcesList').innerHTML = notebook.sources.map(s => `<li>${s}</li>`).join('');
  renderMessages();
}

function renderMessages() {
  const notebook = state.notebooks.find(n => n.id === state.activeNotebookId);
  document.getElementById('messages').innerHTML = notebook.chat.map(m => `<div class="msg ${m.role}">${m.text}</div>`).join('');
}

document.getElementById('backBtn').onclick = () => {
  document.getElementById('workspace').classList.add('hidden');
  document.getElementById('dashboard').classList.remove('hidden');
};

document.getElementById('chatForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  const notebook = state.notebooks.find(n => n.id === state.activeNotebookId);
  notebook.chat.push({ role: 'user', text });
  notebook.chat.push({ role: 'bot', text: `Prototype response: I found relevant context in ${notebook.sources.length} source(s).` });
  input.value = '';
  renderMessages();
});

document.getElementById('newNotebookBtn').onclick = () => document.getElementById('newNotebookModal').showModal();
document.getElementById('newNotebookForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('notebookTitleInput').value.trim();
  const goal = document.getElementById('goalInput').value;
  const sources = document.getElementById('sourcesInput').value.split(',').map(s => s.trim()).filter(Boolean);
  state.notebooks.unshift({ id: crypto.randomUUID(), title, goal, sources, modified: new Date().toISOString(), chat: [] });
  document.getElementById('newNotebookModal').close();
  e.target.reset();
  renderNotebooks();
});

document.getElementById('viewToggle').onclick = () => {
  state.view = state.view === 'grid' ? 'list' : 'grid';
  document.getElementById('viewToggle').textContent = state.view === 'grid' ? 'List View' : 'Grid View';
  renderNotebooks();
};

searchEl.addEventListener('input', renderNotebooks);
sortEl.addEventListener('change', renderNotebooks);

window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === '/') {
    e.preventDefault();
    document.getElementById('chatInput').focus();
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchEl.focus();
  }
});

renderNotebooks();
