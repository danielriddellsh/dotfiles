(async () => {
  const {tc, note} = JSON.parse(window.__res); delete window.__res;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let d = [...document.querySelectorAll('[role=dialog]')].find(d => /Add Result/.test(d.innerText) && d.innerText.includes(tc));
  if (!d) {
    const row = [...document.querySelectorAll('tr')].find(r => r.innerText.includes(tc));
    const b = row.querySelector('[aria-label^="Click to trigger Dropdown"]');
    for (const ty of ['pointerdown','mousedown','pointerup','mouseup','click']) b.dispatchEvent(new (ty.startsWith('pointer') ? PointerEvent : MouseEvent)(ty, {bubbles: true, cancelable: true, view: window}));
    await sleep(1500);
    [...document.querySelectorAll('[role=menuitem]')].find(e => e.innerText.trim() === 'Add Result').click();
    await sleep(2500);
    d = [...document.querySelectorAll('[role=dialog]')].find(d => /Add Result/.test(d.innerText) && d.innerText.includes(tc));
  }
  if (!d) return tc + ': no dialog';
  const status = [...d.querySelectorAll('input')].find(i => { let n = i; for (let k = 0; k < 5; k++) { n = n.parentElement; if (/^Add New Status/.test(n.innerText.trim())) return true; } return false; });
  if (status.value !== 'Passed') return tc + ': status is ' + status.value;
  const e = d.querySelector('#contentEditable'); e.focus(); window.getSelection().selectAllChildren(e);
  const dt = new DataTransfer(); dt.setData('text/plain', note);
  e.dispatchEvent(new ClipboardEvent('paste', {clipboardData: dt, bubbles: true, cancelable: true}));
  await sleep(500);
  const len = e.innerText.trim().length;
  [...d.querySelectorAll('button')].filter(b => b.innerText.trim() === 'Add Result').pop().click();
  await sleep(2500);
  const still = [...document.querySelectorAll('[role=dialog]')].some(x => /Add Result/.test(x.innerText) && x.innerText.includes(tc));
  return tc + ': Passed, note ' + len + ' chars, dialog ' + (still ? 'OPEN' : 'closed');
})().then(v => window.__resOut = v)
