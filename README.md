# RestoHub

**RestoHub** is an ordering and table reservation system for restaurants. It brings the menu, tables, reservations, orders and kitchen statuses together in one place, so guests, waiters and the kitchen always see the same up-to-date information.

Many small restaurants still take reservations by phone and pass orders to the kitchen on paper. This leads to double-booked tables, lost orders and long waiting times. RestoHub is meant to solve this.

This is **Assignment 2 (Web Application Architecture with Express)**: the website from Assignment 1 rewritten with **Express.js**. Manual routing with the `http` module is no longer used. The project is organized into routes, controllers and middleware (MVC-style).

## Team Members

| Name | Group | Contribution |
|------|-------|--------------|
| Umirbek Mardan | IT-2506 | Individual work: Express server (`app.js`), routes, controllers, logger middleware, contact form and saving messages, HTML pages, styles, README |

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
│   └── style.css               # shared stylesheet (served by express.static)
├── views/
│   ├── index.html              # home page
│   ├── about.html              # about page
│   ├── contact.html            # contact page with the form
│   └── 404.html                # page for unknown routes
├── routes/
│   ├── pageRoutes.js           # /, /about, /search, /item/:id
│   └── contactRoutes.js        # GET and POST /contact
├── controllers/
│   ├── pageController.js       # handlers for pages, search, item, 404
│   └── contactController.js    # contact form: validation and saving
├── middleware/
│   └── logger.js               # logs HTTP method + URL
├── utils/
│   └── renderPage.js           # builds HTML for dynamic pages, escapes user input
├── data/
│   └── messages.json           # saved contact messages
├── app.js                      # app setup: middleware, routes, 404
├── package.json
└── README.md
```

## Installation and Running

Requirements: [Node.js](https://nodejs.org/) installed.

1. Open a terminal in the project folder.
2. Install dependencies (Express):
   ```
   npm install
   ```
3. Start the server:
   ```
   npm start
   ```
   or
   ```
   node app.js
   ```
4. Open http://localhost:3000 in your browser.

To use a different port, set the `PORT` environment variable, for example in PowerShell:
```
$env:PORT=3001; node app.js
```

Stop the server with `Ctrl + C`.

## Routes

| Method | Route | Description | Status |
|--------|-------|-------------|--------|
| GET | `/` | Home page | 200 |
| GET | `/about` | Short information about the team and project | 200 |
| GET | `/contact` | Contact page with a form (name, email, message) | 200 |
| POST | `/contact` | Handles the form: validates and saves to `data/messages.json` | 200 / 400 |
| GET | `/search?q=...` | Shows the value of query parameter `q` | 200 / 400 if `q` is missing |
| GET | `/item/:id` | Shows the value of route parameter `id` | 200 |
| GET | `/style.css` | Shared stylesheet (static file) | 200 |
| any | any other route | 404 page | 404 |

## Middleware

- `logger` (custom, `middleware/logger.js`) – prints the HTTP method and URL of every request, e.g. `GET /about`.
- `express.static('public')` – serves static files such as `style.css`.
- `express.urlencoded({ extended: true })` – parses form data into `req.body`.
- 404 handler – added last with `app.use()`, catches all unknown routes.

## How It Works

- `app.js` only sets up the app: middleware, routers and the 404 handler.
- Routes are defined with `express.Router()` in `routes/` and exported with `module.exports`.
- Handler functions are in `controllers/`. Static pages are sent with `res.sendFile(path.join(__dirname, '..', 'views', ...))`.
- `/search` reads `req.query.q`, `/item/:id` reads `req.params.id`, `POST /contact` reads `req.body`.
- **Validation:** if `name`, `email` or `message` is empty, or `q` is missing, the server responds with status **400** and an error page.
- **Saving:** each valid message is added to the array in `data/messages.json` (the file is read first, the new message is pushed, and the whole array is written back), so earlier messages are not lost.
- User input is escaped before it is put into HTML, so it is shown as text.
- All pages share the same navigation menu (Home, About, Contact) and the same stylesheet.

## Testing

- Open `/search?q=pizza` → shows "pizza"; open `/search` → 400.
- Open `/item/42` → shows "42".
- Submit the contact form with all fields → thank-you page, message appears in `data/messages.json`.
- Submit with an empty field (or send a POST in Postman without `name`) → 400.
- Open `/abc` → 404 page.

## Use of AI Tools

Claude (Anthropic) was used during this project:
- Assignment 1: to explain the requirements and how the `http`, `fs` and `path` modules work, to help write the first version of the server, pages and README, and to test routes and status codes.
- Assignment 2: to help rewrite the server with Express, split it into routes, controllers and middleware, add the contact form with validation and saving to JSON, and update this README.

All code was reviewed, tested and understood by me, and I can explain every part of the project.
