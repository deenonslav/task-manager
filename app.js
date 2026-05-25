const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('.filter-btn');
const counter = document.getElementById('counter');
const prioritySelect = document.getElementById('prioritySelect');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateCounter() {
  const active = tasks.filter(t => !t.completed).length;
  counter.textContent = `${active} task${active !== 1 ? 's' : ''} remaining`;
}

function renderTasks() {
  taskList.innerHTML = '';
  let filtered = tasks;
  if (currentFilter === 'active') filtered = tasks.filter(t => !t.completed);
  if (currentFilter === 'completed') filtered = tasks.filter(t => t.completed);

  if (filtered.length === 0) {
    taskList.innerHTML = '<p style="color:#888;text-align:center;padding:20px;">No tasks here!</p>';
  }

  filtered.forEach((task, index) => {
    const realIndex = tasks.indexOf(task);
    const li = document.createElement('li');
    if (task.completed) li.classList.add('completed');
    li.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;">
        <span class="priority-badge priority-${task.priority}">${task.priority}</span>
        <span>${task.text}</span>
      </div>
      <div class="actions">
        <button class="complete-btn" onclick="toggleTask(${realIndex})">
          ${task.completed ? 'Undo' : 'Done'}
        </button>
        <button class="delete-btn" onclick="deleteTask(${realIndex})">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });
  updateCounter();
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text, completed: false, priority: prioritySelect.value });
  saveTasks();
  renderTasks();
  taskInput.value = '';
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

renderTasks();