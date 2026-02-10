# Insert HTML into Email Message (Outlook) - Firefox Extension

This Firefox extension lets you paste raw HTML and insert it into an Outlook Web compose message.

## Features

- Popup UI to paste HTML.
- Inserts HTML into the active Outlook compose editor at the current cursor position.
- Supports:
  - `https://outlook.office.com/*`
  - `https://outlook.live.com/*`

## Install (temporary in Firefox)

1. Open Firefox and go to `about:debugging`.
2. Click **This Firefox**.
3. Click **Load Temporary Add-on...**.
4. Select the `manifest.json` file from this project.
5. Open Outlook Web, start a new email, click inside the body, then use the extension popup.

## Notes

- For safety, Outlook may still sanitize or modify parts of inserted HTML.
- Make sure your cursor is inside the email body before clicking **Insert into email**.
