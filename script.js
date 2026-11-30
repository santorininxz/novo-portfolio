// 01. Personalize seus dados de contato. Deixe vazio para ocultar o link.
const contato = {
  email: '', // Exemplo: 'nome@provedor.com'
  github: '', // Exemplo: 'https://github.com/seuusuario'
  linkedin: '' // Exemplo: 'https://www.linkedin.com/in/seuusuario/'
};

// 02. Tema claro/escuro, com preferência salva localmente.
const root = document.documentElement;
const themeButton = document.querySelector('#theme-toggle');
function applyTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-label', theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro');
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#10101a' : '#f8f7fc';
}
let savedTheme;
try { savedTheme = localStorage.getItem('portfolio-theme'); } catch { /* armazenamento indisponível */ }
applyTheme(savedTheme === 'light' ? 'light' : 'dark');
themeButton.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try { localStorage.setItem('portfolio-theme', theme); } catch { /* mantém o tema nesta página */ }
});

// 03. Menu responsivo.
const menuButton = document.querySelector('#menu-toggle');
const menu = document.querySelector('#nav-links');
const navLinks = [...document.querySelectorAll('.nav-link')];
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}
menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuButton.focus(); }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.nav') && menu.classList.contains('open')) setMenu(false);
});
window.addEventListener('resize', () => { if (window.innerWidth > 680) setMenu(false); });

// 04. Destaque do item de navegação conforme a rolagem.
const sections = [...document.querySelectorAll('main > section[id]')];
function highlightSection() {
  const offset = document.querySelector('.header').offsetHeight + 40;
  let current = sections[0].id;
  sections.forEach(section => { if (section.getBoundingClientRect().top <= offset) current = section.id; });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = sections.at(-1).id;
  navLinks.forEach(link => {
    const active = link.hash === '#' + current;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
highlightSection();

// 05. Filtro dos projetos, sem recarregar a página.
const filters = [...document.querySelectorAll('.filter')];
const projects = [...document.querySelectorAll('.project')];
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filters.forEach(filter => {
    filter.classList.toggle('active', filter === button);
    filter.setAttribute('aria-pressed', String(filter === button));
  });
  projects.forEach(project => { project.hidden = category !== 'all' && project.dataset.category !== category; });
  highlightSection();
}));

// 06. Links de contato. Nenhum dado pessoal fictício é publicado.
const emailLink = document.querySelector('#email-link');
const copyButton = document.querySelector('#copy-email');
const feedback = document.querySelector('#contact-feedback');
const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contato.email);
function showSocial(id, url) {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const link = document.querySelector(id);
    link.href = parsed.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.hidden = false;
    return true;
  } catch { return false; }
}
const githubVisible = showSocial('#github-link', contato.github);
const linkedinVisible = showSocial('#linkedin-link', contato.linkedin);
if (validEmail) {
  emailLink.href = 'mailto:' + contato.email;
  emailLink.hidden = false;
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(contato.email); feedback.textContent = 'E-mail copiado!'; }
    catch { feedback.textContent = 'E-mail: ' + contato.email; }
  });
}
if (validEmail || githubVisible || linkedinVisible) document.querySelector('#contact-placeholder').hidden = true;
document.querySelector('#year').textContent = new Date().getFullYear();
