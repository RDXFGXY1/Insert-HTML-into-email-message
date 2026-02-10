const htmlInput = document.getElementById('htmlInput');
const insertBtn = document.getElementById('insertBtn');
const statusEl = document.getElementById('status');
const extensionApi = globalThis.browser ?? globalThis.chrome;

function setStatus(message, type = '') {
  statusEl.textContent = message;
  statusEl.className = type;
}

function queryActiveTab() {
  if (!extensionApi?.tabs?.query) {
    throw new Error('Extension tabs API is unavailable.');
  }

  return new Promise((resolve, reject) => {
    extensionApi.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const runtimeError = extensionApi.runtime?.lastError;

      if (runtimeError) {
        reject(new Error(runtimeError.message));
        return;
      }

      resolve(tabs || []);
    });
  });
}

function sendInsertMessage(tabId, html) {
  if (!extensionApi?.tabs?.sendMessage) {
    throw new Error('Extension messaging API is unavailable.');
  }

  return new Promise((resolve, reject) => {
    extensionApi.tabs.sendMessage(
      tabId,
      {
        type: 'INSERT_HTML_OUTLOOK',
        payload: { html }
      },
      (response) => {
        const runtimeError = extensionApi.runtime?.lastError;

        if (runtimeError) {
          reject(new Error(runtimeError.message));
          return;
        }

        resolve(response);
      }
    );
  });
}

async function insertHtml() {
  const html = htmlInput.value.trim();

  if (!html) {
    setStatus('Please paste some HTML first.', 'error');
    return;
  }

  try {
    const tabs = await queryActiveTab();
    const [tab] = tabs;

    if (!tab || !tab.id) {
      setStatus('Unable to find active tab.', 'error');
      return;
    }

    const response = await sendInsertMessage(tab.id, html);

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
