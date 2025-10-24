// Elements
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const counter = document.getElementById('counter');
const clearCompleted = document.getElementById('clear-completed');
const themeToggle = document.getElementById('theme-toggle');

// Sound
const ding = new Audio('clean.mp3');

// Load saved theme
document.body.classList.toggle('dark-mode', localStorage.getItem('theme') === 'dark');

// Load tasks from localStorage
if(localStorage.getItem("todos")) {
    todoList.innerHTML = localStorage.getItem("todos");
    updateCounter();
    restoreEvents();
}

// Function to add task
function addTask() {
    if (input.value.trim() === "") return;

    const li = document.createElement('li');
    li.innerHTML = `
      <div class="item-left">
        <input type="checkbox">
        <span>${input.value}</span>
      </div>
      <button class="delete-btn"> 🗑️ Delete </button>
    `;

    todoList.appendChild(li);
    input.value = "";

    addEvents(li);
    saveTasks();
    updateCounter();
}

// Add events to new item
function addEvents(li) {
    const checkbox = li.querySelector('input[type="checkbox"]');
    const deleteBtn = li.querySelector('.delete-btn');

    checkbox.addEventListener('change', function() {
        if (this.checked) {
            li.classList.add('completed');
            ding.play();
            todoList.appendChild(li);
        } else {
            li.classList.remove('completed');
        }
        saveTasks();
        updateCounter();
    });

    deleteBtn.addEventListener('click', function() {
        li.classList.add('deleted');
        setTimeout(() => {
            li.remove();
            saveTasks();
            updateCounter();
        }, 500);
    });
}

// Restore events for loaded tasks
function restoreEvents() {
    document.querySelectorAll('#todo-list li').forEach(li => addEvents(li));
}

// Save tasks
function saveTasks() {
    localStorage.setItem("todos", todoList.innerHTML);
}

// Update counter
function updateCounter() {
    const pending = document.querySelectorAll('#todo-list li:not(.completed)').length;
    counter.textContent = `${pending} tasks pending`;
}

// Event listeners
addBtn.addEventListener('click', addTask);
input.addEventListener('keydown', e => e.key === "Enter" && addTask());

clearCompleted.addEventListener('click', () => {
    document.querySelectorAll('.completed').forEach(li => li.remove());
    saveTasks();
    updateCounter();
});

// Theme toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const darkModeEnabled = document.body.classList.contains('dark-mode');
    themeToggle.textContent = darkModeEnabled ? "☀️ Light Mode" : "🌙 Dark Mode";
    localStorage.setItem('theme', darkModeEnabled ? 'dark' : 'light');
});