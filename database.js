///Database: opens (or creates) thoughts.db and holds every SQL query the site uses
const Database = require("better-sqlite3");
const path = require("path");

const db = new Database(path.join(__dirname, "thoughts.db"));//creates the file if it doesn't exist yet

//Create the table the first time the server runs. On later runs it already exists, so this does nothing.
db.exec(`
  CREATE TABLE IF NOT EXISTS thoughts (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT    NOT NULL,
    rating     INTEGER NOT NULL,
    message    TEXT    NOT NULL,
    created_at TEXT    NOT NULL
  )
`);

//The ? marks are placeholders. Values are sent separately from the SQL, so nobody can sneak SQL code in through the form (SQL injection).
const insertThought = db.prepare("INSERT INTO thoughts (name, rating, message, created_at) VALUES (?, ?, ?, ?)");
const selectThought = db.prepare("SELECT * FROM thoughts WHERE id = ?");
const selectAllThoughts = db.prepare("SELECT * FROM thoughts ORDER BY id DESC");//newest first
const selectStats = db.prepare("SELECT COUNT(*) AS count, ROUND(AVG(rating), 1) AS average FROM thoughts");

function addThought(name, rating, message) {//saves one answer, then returns the saved row
  const result = insertThought.run(name, rating, message, new Date().toISOString());
  return selectThought.get(result.lastInsertRowid);
}
function getThoughts() {//returns an array of every answer
  return selectAllThoughts.all();
}
function getStats() {//returns one object: { count, average }. average is null when there are no answers yet
  return selectStats.get();
}

module.exports = { addThought, getThoughts, getStats };
