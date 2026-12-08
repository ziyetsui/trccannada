'use strict';
const repair = {T1:['G01','G02','G05'],T2:['G25','G26','G35'],T3:['G09','G11','G14'],T4:['G07','G37','G19'],T5:['G29','G30','G21'],T6:['G34','G38','G39']};
const map = document.querySelector('#map');
const panel = document.querySelector('#practice');
const byId = new Map(grammarItems.map(row => [row[0], row]));
const parents = new Map();
function add(parent, tag, text) {
  const item = document.createElement(tag);
  if (text !== undefined) item.textContent = text;
  parent.append(item);
  return item;
}
function link(parent, text, href) {
  const a = add(parent, 'a', text);
  a.href = href;
  return a;
}
let group;
let trunk;
for (const [id,title] of grammarItems) {
  if (repair[id]) {
    trunk = id;
    group = add(map, 'details');
    add(group, 'summary', `树干 ${id.slice(1)} · ${title}`);
  }
  parents.set(id, trunk);
  link(group, repair[id] ? '测这条树干' : `${id} · ${title}`, `#${id}`);
}
function normalize(text) {
  return text.normalize('NFC').trim().toLocaleLowerCase('fr').replace(/[’‘ʼ]/g,"'").replace(/\s+/g,' ');
}
function render() {
  const requested = location.hash.slice(1);
  const id = byId.has(requested) ? requested : 'T1';
  const [,title,rule,...questions] = byId.get(id);
  for (const a of map.querySelectorAll('a')) {
    if (a.hash === `#${id}`) {
      a.setAttribute('aria-current','page');
      a.parentElement.open = true;
    } else a.removeAttribute('aria-current');
  }
  panel.replaceChildren();
  add(panel,'h2',`${repair[id] ? '树干' : '树枝'} · ${title}`);
  add(panel,'p',rule);
  const progress = add(panel,'p');
  progress.setAttribute('role','status');
  const key = `francais.grammar-tree.v1.${id}`;
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem(key)) || []; } catch {}
  const state = questions.map((_,i) => {
    const entry = saved?.[i] || {};
    return {draft:typeof entry.draft === 'string' ? entry.draft : '', first:typeof entry.first === 'boolean' ? entry.first : null, correct:entry.correct === true, shown:entry.shown === true};
  });
  function update() {
    const attempted = state.filter(q => q.first !== null).length;
    const first = state.filter(q => q.first === true).length;
    progress.textContent = `首次独立答对 ${first}/3 · 已检查 ${attempted}/3。` + (first === 3 ? '这三个新例句均已通过；再用自己的内容造一句。' : '核对后可修改重试；首答单独保留。');
    try { localStorage.setItem(key, JSON.stringify(state)); } catch { progress.textContent += ' 当前浏览器无法保存记录。'; }
  }
  questions.forEach((raw,i) => {
    const match = raw.match(/\{([^}]+)\}/);
    const answers = match[1].split('/');
    const q = state[i];
    const box = add(panel,'fieldset');
    add(box,'legend',`第 ${i+1} 题`);
    const form = add(box,'form');
    const label = add(form,'label',raw.replace(match[0], '_____'));
    add(label,'br');
    const input = add(label,'input');
    input.lang = 'fr'; input.autocomplete = 'off'; input.spellcheck = false; input.value = q.draft;
    add(form,'br');
    const check = add(form,'button','核对'); check.type = 'submit';
    const feedback = add(box,'p'); feedback.className = 'feedback'; feedback.setAttribute('role','status');
    const hint = add(box,'div');
    function paint() {
      hint.replaceChildren();
      feedback.textContent = q.correct ? '本次填写正确。' : q.shown ? `参考填写：${answers[0]}` : '';
      if (q.first === false) {
        const target = repair[id]?.[i];
        if (target) link(hint,`针对这题练树枝：${byId.get(target)[1]}`,`#${target}`);
        else link(hint,`复习 ${id} 的解释与例句`,`../../#${id}`);
      }
    }
    input.oninput = () => { q.draft = input.value; q.correct = false; paint(); update(); };
    form.onsubmit = event => {
      event.preventDefault();
      if (!input.value.trim()) { feedback.textContent = '先写下你的答案。'; input.focus(); return; }
      q.correct = answers.some(answer => normalize(answer) === normalize(input.value));
      if (q.first === null) q.first = q.correct;
      if (!q.correct) q.shown = true;
      paint(); update();
    };
    paint();
  });
  if (!repair[id]) link(panel,`返回树干 · ${byId.get(parents.get(id))[1]}`,`#${parents.get(id)}`);
  update();
}
window.addEventListener('hashchange',() => { render(); panel.focus(); });
render();
