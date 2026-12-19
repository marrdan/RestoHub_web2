const path = require('path');
const { renderPage, escapeHtml } = require('../utils/renderPage');

const viewsDir = path.join(__dirname, '..', 'views');

// GET /
function getHome(req, res) {
  res.sendFile(path.join(viewsDir, 'index.html'));
}

// GET /about
function getAbout(req, res) {
  res.sendFile(path.join(viewsDir, 'about.html'));
}

// GET /search?q=...  (query parameter)
function getSearch(req, res) {
  const q = req.query.q;

  if (typeof q !== 'string' || q.trim() === '') {
    return res
      .status(400)
      .send(renderPage('Bad Request', `
        <h1 id="unknown_routes">400 - Bad Request</h1>
        <p>Query parameter <code>q</code> is required, for example <a href="/search?q=pizza">/search?q=pizza</a>.</p>`));
  }

  res.send(renderPage('Search', `
        <h1>Search</h1>
        <p>You searched for: <strong>${escapeHtml(q)}</strong></p>
        <p><a href="/">Back to the home page</a></p>`));
}

// GET /item/:id  (route parameter)
function getItem(req, res) {
  const id = req.params.id;

  res.send(renderPage(`Item ${id}`, `
        <h1>Item</h1>
        <p>Item id: <strong>${escapeHtml(id)}</strong></p>
        <p><a href="/">Back to the home page</a></p>`));
}

// Any unknown route -> 404 page
function notFound(req, res) {
  res.status(404).sendFile(path.join(viewsDir, '404.html'));
}

module.exports = { getHome, getAbout, getSearch, getItem, notFound };
