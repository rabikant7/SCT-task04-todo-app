let tasks = [];

const form = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const dateTimeInput = document.getElementById('task-datetime');
const taskList = document.getElementById('task-list');

// Save and Load functions
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  const saved = localStorage.getItem('tasks');
  if (saved) tasks = JSON.parse(saved);
}

// Render tasks
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task-item';

    // Top section: title & actions
    const topDiv = document.createElement('div');
    topDiv.className = 'task-top';

    const title = document.createElement('span');
    title.className = 'task-title';
    title.textContent = task.title;
    if (task.completed) title.classList.add('completed');

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    // Complete/Incomplete button
    const completeBtn = document.createElement('button');
    completeBtn.textContent = task.completed ? 'Undo' : 'Done';
    completeBtn.onclick = () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    };

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    };

    // Edit button (optional)
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => {
      const newTitle = prompt('Edit task:', task.title);
      if (newTitle && newTitle.trim() !== '') {
        task.title = newTitle;
        saveTasks();
        renderTasks();
      }
    };

    actions.append(completeBtn, editBtn, deleteBtn);
    topDiv.appendChild(title);
    topDiv.appendChild(actions);

    // Bottom: datetime info
    const dt = document.createElement('div');
    dt.className = 'task-datetime';
    const dueDate = new Date(task.datetime);
    dt.textContent = 'Due: ' + dueDate.toLocaleString();

    li.appendChild(topDiv);
    li.appendChild(dt);

    taskList.appendChild(li);
  });
}

// Handle form submit
form.onsubmit = function(e) {
  e.preventDefault();
  const title = taskInput.value.trim();
  const datetime = dateTimeInput.value;
  if (!title || !datetime)
    return alert('Please enter both task and date/time.');
  tasks.push({
    title,
    datetime,
    completed: false
  });
  taskInput.value = '';
  dateTimeInput.value = '';
  saveTasks();
  renderTasks();
};

// On load
loadTasks();
renderTasks();
