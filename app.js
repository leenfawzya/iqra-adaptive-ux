// Tab switcher: shows one demo page per tab using the URL hash (#signup, #home, ...)
const pages = ['signup', 'preferences', 'home', 'bookclub', 'discussion'];
function show() {
  let h = location.hash.slice(1);
  if (!pages.includes(h)) h = pages[0];
  document.getElementById('frame').src = h + '.html';
  document.querySelectorAll('#tabs a').forEach(a => {
    if (a.getAttribute('href') === '#' + h) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}
addEventListener('hashchange', show);
show();
