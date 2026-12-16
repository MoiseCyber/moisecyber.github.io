'use strict';
const toggle = document.querySelector('#language');
const translated = [...document.querySelectorAll('[data-fr]')];
const english = new Map(translated.map(node => [node, node.textContent]));
let lang = 'en';
try { if (localStorage.getItem('portfolio-language') === 'fr') lang = 'fr'; } catch {}
function applyLanguage() {
  document.documentElement.lang = lang;
  translated.forEach(node => { node.textContent = lang === 'fr' ? node.dataset.fr : english.get(node); });
  toggle.textContent = lang === 'fr' ? 'EN' : 'FR';
  toggle.setAttribute('aria-label', lang === 'fr' ? 'Switch to English' : 'Afficher en français');
  document.querySelector('nav').setAttribute('aria-label', lang === 'fr' ? 'Navigation principale' : 'Main navigation');
  document.querySelector('.filters').setAttribute('aria-label', lang === 'fr' ? 'Filtrer les projets' : 'Filter projects');
  try { localStorage.setItem('portfolio-language', lang); } catch {}
}
toggle.addEventListener('click', () => { lang = lang === 'en' ? 'fr' : 'en'; applyLanguage(); });
applyLanguage();
const filters = [...document.querySelectorAll('[data-filter]')];
const projects = [...document.querySelectorAll('article[data-status]')];
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  projects.forEach(project => { project.hidden = button.dataset.filter !== 'all' && project.dataset.status !== button.dataset.filter; });
}));