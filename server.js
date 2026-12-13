const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const routes = {
  '/': 'index.html',
  '/about': 'about.html',
  '/contact': 'contact.html',
};


function sendFile(res, filePath, contentType, statusCode = 200) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      console.error(`Error reading ${filePath}:`, err.message);
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('500 - Internal Server Error');
      return;
    }
    res.writeHead(statusCode, { 'Content-Type': contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  const url = req.url.split('?')[0];


  if (req.method !== 'GET') {
    res.writeHead(405, {
      'Content-Type': 'text/plain; charset=utf-8',
      Allow: 'GET',
    });
    res.end('405 - Method Not Allowed');
    return;
  }

  if (url === '/style.css') {
    const cssPath = path.join(__dirname, 'public', 'style.css');
    sendFile(res, cssPath, 'text/css; charset=utf-8');
    return;
  }


  if (routes[url]) {
    const pagePath = path.join(__dirname, 'views', routes[url]);
    sendFile(res, pagePath, 'text/html; charset=utf-8');
    return;
  }

  
  const notFoundPath = path.join(__dirname, 'views', '404.html');
  sendFile(res, notFoundPath, 'text/html; charset=utf-8', 404);
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
