// Keep the imported pages' original copy buttons working in an opaque reader iframe.
if (window.parent !== window) {
  let nextId = 0;
  const pending = new Map();
  window.addEventListener('message', event => {
    if (event.source !== window.parent || event.data?.type !== 'lesson:copy-result') return;
    const cb = pending.get(event.data.id);
    if (cb) cb(event.data.ok === true);
  });
  function forward(text, fallback) {
    const id = ++nextId;
    return new Promise((resolve, reject) => {
      function finish(ok) {
        clearTimeout(timer);
        pending.delete(id);
        if (ok) resolve();
        else if (fallback) fallback(text).then(resolve, reject);
        else reject(new Error('Clipboard unavailable'));
      }
      const timer = setTimeout(() => finish(false), 800);
      pending.set(id, finish);
      window.parent.postMessage({ type: 'lesson:copy', id, text: String(text) }, '*');
    });
  }
  const clipboard = navigator.clipboard;
  if (clipboard) clipboard.writeText = text => forward(text);
  else Object.defineProperty(navigator, 'clipboard', { value: { writeText: text => forward(text) } });
  const originalExec = document.execCommand.bind(document);
  document.execCommand = function (command, ...args) {
    const copied = originalExec(command, ...args);
    if (!copied && command.toLowerCase() === 'copy') {
      const active = document.activeElement;
      const text = (typeof active?.value === 'string' && active.selectionStart != null)
        ? active.value.slice(active.selectionStart, active.selectionEnd) : String(window.getSelection() ?? '');
      if (text) void forward(text).catch(() => {});
    }
    return copied;
  };
}
