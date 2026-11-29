// Step-One: Creates an Express application instance//
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

//Step-Two: Middleware that parses JSON request bodies//
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

//Step-Three: Middleware that parses URL-encoded form bodies//
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Step-Four: Registers a handler for GET requests//
app.get('/', (req, res) => {
  const accept = req.get('Accept') || '';
  if (accept.includes('text/html') && !accept.startsWith('text/plain')) {
    return res.sendFile(path.join(__dirname, 'index.html'));
  }
  return res.send('Welcome to Wabi Skills 9th Round!');
});

//Step-Five: Registers a handler for POST requests//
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

//Step-Six: test.html a handler for GET requests//
app.get(['/test', '/test.html'], (req, res) => {
  res.sendFile(path.join(__dirname, 'test.html'));
});

//Step-Seven: Starts the server on the given port//
app.listen(PORT, () => {
  console.log(`Server running  →  http://localhost:${PORT}`);
  console.log(`Test route      →  http://localhost:${PORT}/test`);
});