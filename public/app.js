const API_BASE = '/tasks';

const taskForm = document.getElementById('task-form');
const taskTitle = document.getElementById('task-title');
const taskId = document.getElementById('task-id');
const submitBtn = document.getElementById('submit-btn');
const taskList = document.getElementById('task-list');
const statsEl = document.getElementById('stats');

let isEditing = false;

async function fetchTasks() {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error('Failed to fetch tasks');
  return res.json();
}

async function createTask(title) {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to create task');
  }
  return res.json();
}

async function updateTask(id, data) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to update task');
  }
  return res.json();
}

async function deleteTask(id) {
  const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to delete task');
  }
}

function renderTasks(tasks) {
  taskList.innerHTML = '';
  
  if (tasks.length === 0) {
    taskList.innerHTML = '<li class="empty-state">No tasks yet. Add one above!</li>';
    updateStats(tasks);
    return;
  }

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item${task.done ? ' completed' : ''}`;
    li.innerHTML = `
      <input type="checkbox" class="task-checkbox" ${task.done ? 'checked' : ''} data-id="${task.id}">
      <span class="task-title">${escapeHtml(task.title)}</span>
      <div class="task-actions">
        <button class="btn btn-edit" data-id="${task.id}">Edit</button>
        <button class="btn btn-delete" data-id="${task.id}">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  updateStats(tasks);
  attachTaskListeners();
}

function updateStats(tasks) {
  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  const open = total - done;
  statsEl.textContent = `Total: ${total} | Done: ${done} | Open: ${open}`;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function attachTaskListeners() {
  document.querySelectorAll('.task-checkbox').forEach(cb => {
    cb.addEventListener('change', async (e) => {
      const id = Number(e.target.dataset.id);
      const done = e.target.checked;
      try {
        await updateTask(id, { done });
        loadTasks();
      } catch (err) {
        alert(err.message);
        e.target.checked = !done;
      }
    });
  });

  document.querySelectorAll('.btn-edit').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = Number(e.target.dataset.id);
      startEdit(id);
    });
  });

  document.querySelectorAll('.btn-delete').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const id = Number(e.target.dataset.id);
      if (confirm('Delete this task?')) {
        try {
          await deleteTask(id);
          loadTasks();
        } catch (err) {
          alert(err.message);
        }
      }
    });
  });
}

function startEdit(id) {
  const task = document.querySelector(`.task-item [data-id="${id}"]`).closest('.task-item');
  const title = task.querySelector('.task-title').textContent;
  
  taskId.value = id;
  taskTitle.value = title;
  submitBtn.textContent = 'Update Task';
  isEditing = true;
  taskTitle.focus();
}

function cancelEdit() {
  taskId.value = '';
  taskTitle.value = '';
  submitBtn.textContent = 'Add Task';
  isEditing = false;
}

async function handleSubmit(e) {
  e.preventDefault();
  const title = taskTitle.value.trim();
  if (!title) return;

  try {
    if (isEditing) {
      const id = Number(taskId.value);
      await updateTask(id, { title });
    } else {
      await createTask(title);
    }
    cancelEdit();
    loadTasks();
  } catch (err) {
    alert(err.message);
  }
}

async function loadTasks() {
  try {
    const tasks = await fetchTasks();
    renderTasks(tasks);
  } catch (err) {
    taskList.innerHTML = `<li class="empty-state">Error loading tasks: ${err.message}</li>`;
  }
}

taskForm.addEventListener('submit', handleSubmit);

loadTasks();