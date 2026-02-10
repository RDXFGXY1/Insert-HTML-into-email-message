const htmlInput = document.getElementById('htmlInput');
const insertBtn = document.getElementById('insertBtn');
const statusEl = document.getElementById('status');

function setStatus(message, type = '') {
  statusEl.textContent = message;
  statusEl.className = type;
}

async function insertHtml() {
  const html = htmlInput.value.trim();

  if (!html) {
    setStatus('Please paste some HTML first.', 'error');
    return;
  }

  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });

  if (!tab || !tab.id) {
    setStatus('Unable to find active tab.', 'error');
    return;
  }

  try {
    const response = await browser.tabs.sendMessage(tab.id, {
      type: 'INSERT_HTML_OUTLOOK',
      payload: { html }
    });

    if (response?.ok) {
      setStatus('HTML inserted successfully.', 'success');
      return;
    }

    setStatus(response?.error || 'Unable to insert HTML. Click in the compose area and try again.', 'error');
  } catch (error) {
    setStatus('Open an Outlook tab and click into an email draft first.', 'error');
  }
}

insertBtn.addEventListener('click', insertHtml);
