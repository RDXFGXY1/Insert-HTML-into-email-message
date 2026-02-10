function getComposeEditor() {
  const active = document.activeElement;

  if (active && active.isContentEditable) {
    return active;
  }

  const candidates = document.querySelectorAll('[contenteditable="true"], div[role="textbox"]');
  for (const node of candidates) {
    if (node instanceof HTMLElement && node.offsetParent !== null) {
      return node;
    }
  }

  return null;
}

function insertHtmlIntoEditor(editor, html) {
  editor.focus();

  const selection = window.getSelection();

  if (!selection || selection.rangeCount === 0) {
    editor.insertAdjacentHTML('beforeend', html);
    return;
  }

  const range = selection.getRangeAt(0);
  range.deleteContents();

  const fragment = range.createContextualFragment(html);
  const lastNode = fragment.lastChild;
  range.insertNode(fragment);

  if (lastNode) {
    range.setStartAfter(lastNode);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
  }
}

browser.runtime.onMessage.addListener((message) => {
  if (message?.type !== 'INSERT_HTML_OUTLOOK') {
    return undefined;
  }

  const html = message.payload?.html;
  if (!html) {
    return Promise.resolve({ ok: false, error: 'No HTML payload received.' });
  }

  const editor = getComposeEditor();
  if (!editor) {
    return Promise.resolve({ ok: false, error: 'No active Outlook compose editor detected.' });
  }

  insertHtmlIntoEditor(editor, html);
  return Promise.resolve({ ok: true });
});
