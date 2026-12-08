'use strict';
for (const unit of document.querySelectorAll('[data-unit]')) {
  const prefix = `francais.scenarios.v1.${unit.dataset.unit}.`;
  for (const field of unit.querySelectorAll('textarea, input')) {
    const key = prefix + (field.dataset.save || field.name);
    try {
      const value = localStorage.getItem(key);
      if (field.type === 'radio') field.checked = value === field.value;
      else if (field.type === 'checkbox') field.checked = value === 'true';
      else field.value = value || '';
    } catch { document.querySelector('#storage').textContent = '当前浏览器无法保存练习记录。'; }
    field.addEventListener('input', () => {
      const quiz = field.closest('fieldset');
      if (quiz) quiz.querySelector('[role=status]').textContent = '';
      try {
        localStorage.setItem(key, field.type === 'checkbox' ? String(field.checked) : field.value);
      } catch { document.querySelector('#storage').textContent = '当前浏览器无法保存练习记录。'; }
    });
  }
  for (const quiz of unit.querySelectorAll('fieldset')) {
    quiz.querySelector('[data-check]').addEventListener('click', () => {
      const picked = quiz.querySelector(':checked');
      const status = quiz.querySelector('[role=status]');
      if (!picked) status.textContent = '先选一个答案。';
      else if (picked.value === quiz.dataset.answer) status.textContent = '答对了。';
      else status.textContent = '再听一遍留言或回看通知，核对关键信息。';
    });
  }
}

function openRetest() {
  if (location.hash === '#appointment-retest') document.getElementById('appointment-retest').open = true;
}
openRetest();
window.addEventListener('hashchange', openRetest);
