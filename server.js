const express = require('express');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const openapiPath = path.join(__dirname, 'openapi.json');
const openapiSpec = JSON.parse(fs.readFileSync(openapiPath, 'utf8'));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapiSpec));

let tasks = [
  { id: 1, title: 'Learn Express', done: false },
  { id: 2, title: 'Build a CRUD API', done: true },
  { id: 3, title: 'Deploy to GitHub', done: false }
];
let nextId = 4;

function notFound(res, id) {
  return res.status(404).json({ error: `Task ${id} not found` });
}

function validateTitle(req, res) {
  if (!req.body?.title || !req.body.title.trim()) {
    return res.status(400).json({ error: 'title is required' });
  }
  return null;
}

app.get('/', (req, res) => {
  res.json({
    name: 'Task Manager API',
    version: '1.0.0',
    endpoints: ['/tasks', '/health', '/docs']
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.get('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const task = tasks.find(t => t.id === id);
  if (!task) return notFound(res, id);
  res.json(task);
});

app.post('/tasks', (req, res) => {
  const err = validateTitle(req, res);
  if (err) return;
  const task = { id: nextId++, title: req.body.title.trim(), done: false };
  tasks.push(task);
  res.status(201).json(task);
});

app.put('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const task = tasks.find(t => t.id === id);
  if (!task) return notFound(res, id);

  const err = validateTitle(req, res);
  if (err) return;

  task.title = req.body.title.trim();
  if (typeof req.body.done === 'boolean') task.done = req.body.done;
  res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) return notFound(res, id);
  tasks.splice(idx, 1);
  res.status(204).send();
});

app.use((req, res) => {
  if (req.accepts('html')) {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  } else {
    res.status(404).json({ error: 'Not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Swagger UI at http://localhost:${PORT}/docs`);
});