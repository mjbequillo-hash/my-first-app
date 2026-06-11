const API = 'http://localhost:3000'; // your backend server address
// --- LOAD TASKS ON STARTUP ---
async function loadTasks() {
const res = await fetch(`${API}/tasks`); // GET request to server
const tasks = await res.json(); // convert response to JS array
document.getElementById('taskList').innerHTML = '';
tasks.forEach(task => renderTask(task)); // draw each task on the page
}
// --- ADD A TASK ---
async function addTask() {
const input = document.getElementById('taskInput');
const text = input.value.trim();
if (!text) return;
const res = await fetch(`${API}/tasks`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ text }) // send task text as JSON
});
const task = await res.json(); // server returns the saved task with an id
renderTask(task);
input.value = '';
}
// --- RENDER ONE TASK ---
function renderTask(task) {
const li = document.createElement('li');
li.id = `task-${task.id}`; // gives the element a unique id
li.innerHTML = `
<span>${task.text}</span>
<button onclick='deleteTask(${task.id})'>Delete</button>
`;
document.getElementById('taskList').appendChild(li);
}
// --- DELETE A TASK ---
async function deleteTask(id) {
await fetch(`${API}/tasks/${id}`, { method: 'DELETE' });
document.getElementById(`task-${id}`).remove(); // remove from screen
}
// --- RUN ON PAGE LOAD ---
document.addEventListener('DOMContentLoaded', () => {
loadTasks(); // fetch and display existing tasks
document.getElementById('taskInput')
.addEventListener('keypress', e => {
if (e.key === 'Enter') addTask();
});
});
