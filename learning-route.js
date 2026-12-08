// Research bookmarks originally pointed to sections of the site homepage.
function restoreResearchBookmark() {
  if (location.hash.length > 1 && !document.getElementById(location.hash.slice(1))) {
    location.replace('research.html' + location.search + location.hash);
  }
}
restoreResearchBookmark();
window.addEventListener('hashchange', restoreResearchBookmark);

const storageKey = 'french.route.last-task.v1';
const tasks = [...document.querySelectorAll('a[data-task]')];
const resume = document.getElementById('resume');
function showLastTask() {
  try {
    const last = tasks.find(link => link.getAttribute('href') === localStorage.getItem(storageKey));
    if (last) {
      resume.href = last.href;
      resume.textContent = '继续上次练习 · ' + last.textContent;
      resume.hidden = false;
    }
  } catch { /* All tasks remain available when browser storage is disabled. */ }
}
for (const link of tasks) {
  link.addEventListener('click', () => {
    try { localStorage.setItem(storageKey, link.getAttribute('href')); } catch { /* Optional history. */ }
  });
}
window.addEventListener('pageshow', showLastTask);
showLastTask();
