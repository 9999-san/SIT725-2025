const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies (for POST requests)
app.use(express.json());

// Serve static files from the "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// In-memory array to store quotes
let quotes = [
  "The best way to predict the future is to invent it.",
  "Life is 10% what happens to us and 90% how we react to it.",
  "The only limit to our realization of tomorrow is our doubts of today.",
  "Do not wait to strike till the iron is hot; but make it hot by striking."
];

// GET endpoint to retrieve a random quote
app.get('/api/quote', (req, res) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  res.json({ quote: quotes[randomIndex] });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: "Your server is stable" });
});

// GET: Add Two Numbers
app.get('/add', (req, res) => {
  const num1 = parseFloat(req.query.num1);
  const num2 = parseFloat(req.query.num2);
  const sum = num1 + num2;
  res.json({ num1: num1, num2: num2, sum: sum });
});

// Start the server
app.listen(PORT, () => {
  console.log("App listening on: " + PORT);
  console.log("http://localhost:" + PORT);
  console.log(`Server is running at http://localhost:${PORT}`);
});
