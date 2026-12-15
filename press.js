(() => {
  const status = document.querySelector('#copy-press-status');
  for (const button of document.querySelectorAll('button[data-copy]')) {
    const bio = document.getElementById(button.dataset.copy);
    if (!bio || !status) continue;
    button.hidden = false;
    button.addEventListener('click', async () => {
      status.textContent = '';
      try {
        await navigator.clipboard.writeText(bio.textContent.trim());
        status.textContent = button.dataset.copy === 'press-bio-short' ? 'Подпись скопирована' : 'Биография скопирована';
      } catch {
        const selection = window.getSelection();
        if (selection) {
          const range = document.createRange();
          range.selectNodeContents(bio);
          selection.removeAllRanges();
          selection.addRange(range);
        }
        status.textContent = 'Скопируйте выделенный текст вручную';
      }
    });
  }
})();

const toggle = document.querySelector('.toggle');
const menu = document.querySelector('#menu');
toggle.hidden = false;
function toggleMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Закрыть' : 'Меню';
  menu.classList.toggle('open',open);
}
toggle.onclick = () => toggleMenu(!menu.classList.contains('open'));
document.querySelector('nav').addEventListener('click', e=>{ if(e.target.closest('a')) toggleMenu(false); });
document.addEventListener('keydown',e=>{if(e.key==='Escape' && menu.classList.contains('open')) {toggleMenu(false);toggle.focus();}});
const field = document.querySelector('#search');
document.querySelector('.filter').hidden = false;
const normalize = s => s.trim().toLowerCase().replace(/ё/g,'е');
field.addEventListener('input',()=>{
  const query = normalize(field.value);
  let count = 0;
  for(const group of document.querySelectorAll('.bookgroup')){
    let matches = 0;
    for(const book of group.querySelectorAll('li')){
      book.hidden = !normalize(book.firstChild.textContent).includes(query);
      if(!book.hidden) matches++;
    }
    group.hidden = !matches;
    count += matches;
  }
  document.querySelector('#found').textContent = query ? (count ? 'Найдено изданий: '+count : 'Совпадений нет. Попробуйте другое слово.') : '';
});
