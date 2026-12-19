const path = require('path');
const fs = require('fs');
const { renderPage, escapeHtml } = require('../utils/renderPage');

const messagesFile = path.join(__dirname, '..', 'data', 'messages.json');

// Read all saved messages; if the file is missing or empty, start with []
function readMessages() {
  try {
    const text = fs.readFileSync(messagesFile, 'utf8');
    const data = JSON.parse(text);
    return Array.isArray(data) ? data : [];
  } catch (err) {
    return [];
  }
}

// GET /contact
function getContact(req, res) {
  res.sendFile(path.join(__dirname, '..', 'views', 'contact.html'));
}

// POST /contact
function postContact(req, res) {
  console.log(req.body);

  // In Express 5 req.body is undefined if the request has no form data
  const body = req.body || {};
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const message = String(body.message || '').trim();

  // Server-side validation: all fields are required
  const missing = [];
  if (!name) missing.push('name');
  if (!email) missing.push('email');
  if (!message) missing.push('message');

  if (missing.length > 0) {
    return res.status(400).send(renderPage('Bad Request', `
        <h1 id="unknown_routes">400 - Bad Request</h1>
        <p>Please fill in all fields. Missing: <strong>${missing.join(', ')}</strong>.</p>
        <p><a href="/contact">Back to the form</a></p>`));
  }

  // Add the new message to the old ones and save everything back
  const messages = readMessages();
  messages.push({
    name,
    email,
    message,
    date: new Date().toISOString(),
  });
  fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));

  res.send(renderPage('Message Sent', `
        <h1>Thank you, ${escapeHtml(name)}!</h1>
        <p>Your message has been received. We will reply to <strong>${escapeHtml(email)}</strong>.</p>
        <p><a href="/">Back to the home page</a></p>`));
}

module.exports = { getContact, postContact };
