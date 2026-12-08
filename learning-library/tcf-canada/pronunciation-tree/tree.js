'use strict';
const byId = new Map(nodes.map(node => [node.id, node]));
const parents = new Map();
const map = document.querySelector('#map');
const panel = document.querySelector('#practice');
const repair = {T1:['V1','V3','V2'], T2:['C1','C2','C3'], T3:['S2','S1','S3'], T4:['R1','R2','R3'], T5:['D1','D2','D3']};
function add(parent, tag, text) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  parent.append(el);
  return el;
}
function link(parent, title, href) { const a = add(parent,'a',title); a.href = href; return a; }
let group;
let trunk;
for (const node of nodes) {
  if (repair[node.id]) {
    trunk = node.id;
    group = add(map,'details'); add(group,'summary',`树干 ${trunk.slice(1)} · ${node.title}`);
  }
  parents.set(node.id,trunk);
  link(group, node.id === trunk ? '测这条树干' : node.title, `#${node.id}`);
}
function render() {
  const node = byId.get(location.hash.slice(1)) || nodes[0];
  for (const a of map.querySelectorAll('a')) {
    if (a.hash === `#${node.id}`) { a.setAttribute('aria-current','page'); a.parentElement.open = true; }
    else a.removeAttribute('aria-current');
  }
  for (const audio of panel.querySelectorAll('audio')) audio.pause();
  panel.replaceChildren();
  add(panel,'h2',`${repair[node.id] ? '树干' : '树枝'} · ${node.title}`);
  add(panel,'p',node.rule);
  const key = `francais.sound-tree.v1.${node.id}`;
  let state;
  try { state = JSON.parse(localStorage.getItem(key)); } catch {}
  if (!Array.isArray(state) || state.length !== 3) state = [null,null,null];
  const status = add(panel,'p'); status.setAttribute('role','status');
  function progress(save) {
    const spoken = state[2] || '待自评';
    status.textContent = `听辨首答 ${state.slice(0,2).filter(x=>x?.first===true).length}/2 正确，已答 ${state.slice(0,2).filter(Boolean).length}/2。开口：${spoken}。`;
    if (save) { try { localStorage.setItem(key,JSON.stringify(state)); } catch { status.textContent += ' 本次进度仅在页面内有效。'; } }
  }
  node.qs.forEach((q,i) => {
    const speaking = i === 2;
    const box = add(panel,'fieldset'); add(box,'legend',`第 ${i+1} 题 · ${speaking ? '开口自评' : '听辨'}`);
    add(box,'p',q[1]);
    if (speaking) add(box,'p',q[0]).lang = 'fr';
    const audio = add(box,'audio'); audio.controls = true; audio.preload = 'metadata'; audio.src = `audio/${node.id}-${i+1}.mp3`;
    audio.setAttribute('aria-label',speaking ? '读完后播放示范' : `播放第 ${i+1} 题`);
    audio.onplay = () => panel.querySelectorAll('audio').forEach(other=>{if(other!==audio) other.pause();});
    audio.onerror = () => add(box,'p','音频载入失败，请检查页面和 audio 目录是否一同打开，或刷新重试。');
    if (speaking) add(box,'p',`自评标准：${q[2]}`);
    const choices = add(box,'div'); choices.className = 'choices';
    const feedback = add(box,'p'); feedback.setAttribute('role','status');
    function paint() {
      feedback.replaceChildren();
      const entry = state[i]; if (!entry) return;
      let revisit;
      if (speaking) { feedback.textContent = `本次自评：${entry}。`; revisit = entry === '还需练习'; }
      else { feedback.textContent = `${entry.last ? '本次正确' : '本次有误'}。原声：${q[0]} ${q[4]} `; revisit = !entry.first; }
      if (revisit && repair[node.id]) {
        const target = byId.get(repair[node.id][i]); link(feedback,`针对这题练：${target.title}`,`#${target.id}`);
      }
    }
    let options = speaking ? ['达到标准','还需练习'] : [q[2],q[3]];
    if (!speaking && (nodes.indexOf(node)+i)%2===0) options.reverse();
    for (const option of options) {
      const button = add(choices,'button',option); button.type='button';
      button.onclick = () => {
        if (speaking) state[i] = option;
        else { const correct = option === q[2]; state[i] = {first:state[i]?.first ?? correct,last:correct}; }
        paint(); progress(true);
      };
    }
    paint();
  });
  if (!repair[node.id]) {
    const refs = add(panel,'p','回原课：'); refs.className='branches';
    for (const id of node.refs) link(refs,id,`../../index.html#${id}`);
    link(panel,'返回树干综合测验',`#${parents.get(node.id)}`);
  }
  progress(false);
}
window.addEventListener('hashchange',()=>{render();panel.focus();});
render();
