const express = require('express'); // load the express package
const cors = require('cors'); // load the cors package
const app = express(); // create the server app
app.use(cors()); // allow the frontend to connect
app.use(express.json()); // allow the server to read JSON data
// --- DATA STORAGE ---
// In a real app this would be a database (MySQL, PostgreSQL, etc.)
// For now we store tasks in an array — it resets when the server restarts
let tasks = [];
// --- ROUTES ---
// A route is a URL the frontend can call. There are three types here:
// GET /tasks → return the full list of tasks
app.get('/tasks', (req, res) => {
res.json(tasks);
});
// POST /tasks → receive a new task and add it to the list
app.post('/tasks', (req, res) => {
const task = {
id: Date.now(), // unique number based on current time
text: req.body.text, // the task text sent from the frontend
done: false
};
tasks.push(task);
res.json(task); // send the new task back to confirm
});
// DELETE /tasks/:id → remove the task with the matching id
app.delete('/tasks/:id', (req, res) => {
tasks = tasks.filter(t => t.id !== parseInt(req.params.id));
res.json({ message: 'Task deleted' });
});
// --- START THE SERVER ---
app.listen(3000, () => {
console.log('Server is running at http://localhost:3000');
});