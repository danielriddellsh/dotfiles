// Fill the open "Create Test Case" dialog without focusing Safari.
// Input: window.__tcSpec = JSON string {title, pre, step, result}.
// Lexical editors take a synthetic paste; plain inputs take the native setter.
(() => {
  const d = JSON.parse(window.__tcSpec); delete window.__tcSpec;
  const setVal = (el, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, v); el.dispatchEvent(new Event('input', {bubbles: true})); };
  setVal(document.querySelector('#test-case-name'), d.title);
  // #contentEditable order in the dialog: 2 Preconditions, 3 Step 01, 4 Additional data, 5 Result
  const eds = document.querySelectorAll('#contentEditable');
  for (const [i, text] of [[2, d.pre], [3, d.step], [5, d.result]]) {
    const e = eds[i]; e.focus();
    window.getSelection().selectAllChildren(e);
    const dt = new DataTransfer(); dt.setData('text/plain', text);
    e.dispatchEvent(new ClipboardEvent('paste', {clipboardData: dt, bubbles: true, cancelable: true}));
  }
  return 'filled';
})()
