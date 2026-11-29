# Assignment 06 – Introduction to Express.js and Node.js

**Wabi Skills · 9th Round Full Stack Development**  
**Author:** Simiret Demise Gebretsadik

---

## Overview

This project creates a web server using **Node.js** and **Express.js**.  
It serves a clean HTML home page on `GET /` for browsers, returns `Welcome to WabiSkills 9th Round!` for API/test requests, provides an interactive testing html on `GET /test` (and `/test.html`), and handles student registration on `POST /register`.

---

## Project Structure

```
Express-Project-Wabiskills/
├── server.js         ← Express server, middleware, and routes
├── index.html        ← Clean home page with project details and Go To Test (GET & POST) button
├── test.html         ← Interactive UI to test GET / and POST /register
├── package.json      ← Project metadata and dependencies
├── package-lock.json ← Dependency lockfile
└── README.md         ← Project documentation
└── photos(test)      ← Photos of test result 
```

---

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start
# or: node server.js
```

The terminal will print:
```
Server running  →  http://localhost:3000
Test route         →  http://localhost:3000/test
```

Open `http://localhost:3000/` in your browser to view the home page, then click the **Go To Test (GET & POST)** button to go to `http://localhost:3000/test`.

---

## Implementation

### 1. Import and Configure Express

```js
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
```

- `express.json()` parses incoming `application/json` request bodies into `req.body`.
- `express.urlencoded({ extended: true })` parses form submissions into `req.body`.
- CORS headers allow testing from both `http://localhost:3000/test` and local `file://` pages.

---

### 2. `GET /` (Home Page & Welcome Text)

```js
app.get('/', (req, res) => {
  const accept = req.get('Accept') || '';
  if (accept.includes('text/html') && !accept.startsWith('text/plain')) {
    return res.sendFile(path.join(__dirname, 'index.html'));
  }
  return res.send('Welcome to WabiSkills 9th Round!');
});
```

- When opened in a browser (`Accept: text/html`), serves `index.html` showing **Wabi Skills 9th Round Full Stack Development**, **Project 6 · Express and Node.js**, **Name: Simiret Demise Gebretsadik**, and a **Test** button linking to `/test`.
- When called from the Test UI (`Accept: text/plain`) or `curl`, returns `Welcome to WabiSkills 9th Round!`.

---

### 3. `GET /test` & `GET /test.html` (test)

```js
app.get(['/test', '/test.html'], (req, res) => {
  res.sendFile(path.join(__dirname, 'test.html'));
});
```

Serves `test.html`, which displays clean, human-readable results for `GET /`, successful `POST /register` submissions, missing fields (`All fields are required`), and invalid emails (`Please provide a valid email address.`).

---

### 4. `POST /register`

```js
app.post('/register', (req, res) => {
  const { fullName, email, course } = req.body || {};

  const trimmedName = typeof fullName === 'string' ? fullName.trim() : '';
  const trimmedEmail = typeof email === 'string' ? email.trim() : '';
  const trimmedCourse = typeof course === 'string' ? course.trim() : '';

  if (!trimmedName || !trimmedEmail || !trimmedCourse) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required',
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.',
    });
  }

  return res.status(201).json({
    success: true,
    message: 'Student registered successfully!',
    student: {
      fullName: trimmedName,
      email: trimmedEmail,
      course: trimmedCourse,
    },
  });
});
```

- Safely reads `fullName`, `email`, and `course` from `req.body` and trims whitespace.
- Returns **400 Bad Request** with `All fields are required` if any field is missing.
- Returns **400 Bad Request** with `Please provide a valid email address.` if the email format is invalid.
- Returns **201 Created** with the registered student object on success.

---

## Testing

### 1. Browser Testing

1. Start the server with `node server.js`.
2. Visit `http://localhost:3000/` and click **Test**.
3. On `http://localhost:3000/test`:
   - Click **Send Request** under **Task 3 (`GET /`)** to see `Welcome to WabiSkills 9th Round!`.
   - Fill in **Full Name**, **Email**, and **Course** under **Task 4 (`POST /register`)** and click **Register Student** to see the formatted registration confirmation.
   - Leave any field blank to see `All fields are required`, or enter an invalid email to see `Please provide a valid email address.`.

### 2. `curl` Testing

**GET `/`:**
```bash
curl http://localhost:3000/
```
**Response:**
```
Welcome to WabiSkills 9th Round!
```

**POST `/register` (valid request):**
```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Simiret Demise Gebretsadik","email":"simiretdemise@gmail.com","course":"Fullstack Web Development"}'
```

**Response (`201 Created`):**
```json
{
  "success": true,
  "message": "Student registered successfully!",
  "student": {
    "fullName": "Simiret Demise Gebretsadik",
    "email": "simiretdemise@gmail.com",
    "course": "Fullstack Web Development"
  }
}
```

**POST `/register` (missing field — `400 Bad Request`):**
```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Test","email":"test@example.com"}'
```

**Response (`400 Bad Request`):**
```json
{
  "success": false,
  "message": "All fields are required"
}
```

---

## Key Concepts

| Concept | What it does |
|---|---|
| `express()` | Creates an Express application instance |
| `app.use(express.json())` | Middleware that parses JSON request bodies |
| `app.use(express.urlencoded({ extended: true }))` | Middleware that parses URL-encoded form bodies |
| `app.get(path, handler)` | Registers a handler for GET requests |
| `app.post(path, handler)` | Registers a handler for POST requests |
| `req.body` | The parsed request body sent by the client |
| `res.send()` | Sends a text response |
| `res.sendFile()` | Sends an HTML or static file in response |
| `res.status(n).json(obj)` | Sends a JSON response with an HTTP status code |
| `app.listen(port, cb)` | Starts the server on the given port |