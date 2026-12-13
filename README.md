# RestoHub

**RestoHub** is an ordering and table reservation system for restaurants. It brings the menu, tables, reservations, orders and kitchen statuses together in one place, so guests, waiters and the kitchen always see the same up-to-date information.

Many small restaurants still take reservations by phone and pass orders to the kitchen on paper. This leads to double-booked tables, lost orders and long waiting times. RestoHub is meant to solve this.

This is **Assignment 1 (Server-Side Programming Fundamentals with Node.js)**: a website served by a Node.js server built only with the built-in `http`, `fs` and `path` modules. Express is not used.

## Team Members
Umirbek Mardan | IT-2506 | Individual work: server and routes (`server.js`), HTML pages, styles, README |

GitHub: [github.com/marrdan](https://github.com/marrdan)

## Planned Features

- Menu with categories, prices and dish availability
- List of restaurant tables with the number of seats
- Online table reservation with date, time and number of guests
- Orders for each table with several menu items
- Kitchen screen with order statuses: New → Cooking → Ready → Served
- Admin panel to manage the menu, tables and reservations

## Project Structure

```
project-root/
├── public/
│   └── style.css      # shared stylesheet for all pages
├── views/
│   ├── index.html     # home page
│   ├── about.html     # about page
│   ├── contact.html   # contact page
│   └── 404.html       # page for unknown routes
├── server.js          # Node.js server
├── package.json
└── README.md
```

## Installation and Running

Requirements: [Node.js](https://nodejs.org/) installed. No packages need to be installed (`npm install` is not required), because the project uses only built-in Node.js modules.

1. Open a terminal in the project folder.
2. Start the server:
   ```
   npm start
   ```
   or
   ```
   node server.js
   ```
3. Open http://localhost:3000 in your browser.

To use a different port, set the `PORT` environment variable, for example in PowerShell:
```
$env:PORT=3001; node server.js
```

Stop the server with `Ctrl + C`.

## Routes

| Method | Route | Description | Status |
|--------|-------|-------------|--------|
| GET | `/` | Home page: project name, description, team, planned features | 200 |
| GET | `/about` | Short information about the team and project | 200 |
| GET | `/contact` | Contact information (email, GitHub link) | 200 |
| GET | `/style.css` | Shared stylesheet | 200 |
| GET | any other route | 404 page | 404 |
| any other method | any route | "Method Not Allowed" | 405 |

If a page or stylesheet file cannot be read, the server responds with status **500**.

## How It Works

- The server is created with `http.createServer`.
- Every request is logged to the console as method + URL, for example `GET /about`.
- The query string is ignored when matching routes, so `/about?x=1` also opens the about page.
- HTML and CSS files are read with `fs.readFile`, and file paths are built with `path.join(__dirname, ...)`.
- Each response has the correct `Content-Type`: `text/html` for pages and `text/css` for the stylesheet.
- All pages share the same navigation menu and the same stylesheet.

## Use of AI Tools

Claude (Anthropic) was used during this assignment:
- to explain the assignment requirements and how the Node.js `http`, `fs` and `path` modules work;
- to help write the first version of `server.js`, the HTML pages and this README;
- to test the routes and status codes (200, 404, 405, 500).
- writing readme

After that I edited the pages and the stylesheet myself (texts, colors, navigation). All code was reviewed, tested and understood by me, and I can explain every part of the project.
