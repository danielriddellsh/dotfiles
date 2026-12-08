// Add a Jira requirement chip in the open dialog (test case or test run).
// Input: window.__reqKey = "NEO-1234". Output: window.__reqOut.
(async () => {
  const key = window.__reqKey; delete window.__reqKey;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const d = [...document.querySelectorAll('[role=dialog]')].pop();
  const setVal = (el, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, v); el.dispatchEvent(new Event('input', {bubbles: true})); };
  const r = [...d.querySelectorAll('input[id^=headlessui-combobox-input]')].find(i => { let n = i; for (let k = 0; k < 6; k++) { n = n.parentElement; if (/^Requirements/.test(n.innerText.trim())) return true; } return false; });
  if (!r) return 'no requirements input';
  r.focus(); r.click(); setVal(r, key);
  let opt; for (let k = 0; k < 20 && !opt; k++) { await sleep(300); opt = [...document.querySelectorAll('[role=option]')].find(o => o.innerText.includes(key)); }
  if (opt) {
    for (const ty of ['pointermove', 'mousemove', 'pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'])
      opt.dispatchEvent(new (ty.startsWith('pointer') ? PointerEvent : MouseEvent)(ty, {bubbles: true, cancelable: true, view: window}));
  }
  await sleep(1000);
  const chip = () => [...d.querySelectorAll('*')].some(x => x.childElementCount === 0 && x.textContent.trim() === key);
  if (!chip()) { r.focus(); setVal(r, key); await sleep(2000); r.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true, cancelable: true})); await sleep(1000); }
  r.blur();
  return chip() ? 'chip ' + key : 'NO CHIP';
})().then(v => window.__reqOut = v)
