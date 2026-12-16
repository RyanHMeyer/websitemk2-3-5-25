///Web server: run it with "npm start", then open http://localhost:3000
const express = require("express");
const path = require("path");
const { addThought, getThoughts, getStats } = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;//use the port the computer gives us, or 3000 if it doesn't give one

const MAX_NAME = 50;
const MAX_MESSAGE = 500;

//Serve everything inside public/ (HTML, CSS, JS, images). Files outside of public/ can't be reached from the browser.
app.use(express.static(path.join(__dirname, "public")));

//Read JSON sent by the browser and put it in req.body
app.use(express.json());

///Check a submitted answer. Returns an object with one message per bad field, or an empty object if everything is fine.
function validateThought(name, rating, message) {
  const errors = {};
  if (!name || name.trim() === "" || name.length > MAX_NAME) {
    errors.name = `Name must be 1 to ${MAX_NAME} characters.`;
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 74642) {
    errors.rating = "Rating must be a whole number from 1 to 74642.";
  }
  if (!message || message.trim() === "" || message.length > MAX_MESSAGE) {
    errors.message = `Thoughts must be 1 to ${MAX_MESSAGE} characters.`;
  }
  return errors;
}

///API
//Save a new answer
app.post("/api/thoughts", (req, res) => {
  const { name, rating, message } = req.body;
  const errors = validateThought(name, rating, message);
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ errors });//400 = the request had bad data
  }
  res.status(201).json(addThought(name, rating, message));//201 = something new was created
});

//Get every answer, newest first
app.get("/api/thoughts", (req, res) => {
  res.json(getThoughts());
});

//Get the number of answers and the average rating
app.get("/api/thoughts/stats", (req, res) => {
  res.json(getStats());
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
