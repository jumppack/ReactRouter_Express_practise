import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { WebSocketServer } from 'ws';
import http from 'http';
import { users, projects, tasks } from './data';

dotenv.config();

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// 7.3 Auth Endpoints
app.post('/api/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    const { password: _, ...userWithoutPassword } = user;
    // Mock JWT token just by combining id and role
    const token = Buffer.from(JSON.stringify({ id: user.id, role: user.role })).toString('base64');
    res.json({ token, user: userWithoutPassword });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.get('/api/auth/me', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'No token' });
  
  const token = authHeader.split(' ')[1];
  try {
    const payload = JSON.parse(Buffer.from(token, 'base64').toString('ascii'));
    const user = users.find(u => u.id === payload.id);
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    } else {
      res.status(401).json({ error: 'User not found' });
    }
  } catch (e) {
    res.status(401).json({ error: 'Invalid token' });
  }
});

// 7.4 Projects & Tasks
app.get('/api/projects', (req: Request, res: Response) => {
  const search = req.query.search as string;
  let result = projects;
  if (search) {
    result = projects.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  }
  setTimeout(() => res.json(result), 500); // Simulate network delay
});

app.get('/api/projects/:id', (req: Request, res: Response) => {
  const project = projects.find(p => p.id === req.params.id);
  if (project) res.json(project);
  else res.status(404).json({ error: 'Not found' });
});

app.get('/api/tasks', (req: Request, res: Response) => {
  const projectId = req.query.projectId as string;
  let result = tasks;
  if (projectId) {
    result = tasks.filter(t => t.projectId === projectId);
  }
  res.json(result);
});

app.post('/api/tasks', (req: Request, res: Response) => {
  const newTask = { ...req.body, id: Date.now().toString() };
  tasks.push(newTask);
  
  // Notify WS clients
  wss.clients.forEach(client => {
    if (client.readyState === 1) client.send(JSON.stringify({ type: 'TASK_ADDED', payload: newTask }));
  });
  
  res.status(201).json(newTask);
});

app.patch('/api/tasks/:id', (req: Request, res: Response) => {
  const index = tasks.findIndex(t => t.id === req.params.id);
  if (index > -1) {
    tasks[index] = { ...tasks[index], ...req.body };
    res.json(tasks[index]);
  } else {
    res.status(404).json({ error: 'Not found' });
  }
});

app.delete('/api/tasks/:id', (req: Request, res: Response) => {
  const index = tasks.findIndex(t => t.id === req.params.id);
  if (index > -1) {
    tasks.splice(index, 1);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Not found' });
  }
});

app.get('/api/team', (req: Request, res: Response) => {
  res.json(users.map(({ password, ...u }) => u));
});

// 7.5 Server-Sent Events
app.get('/api/events', (req: Request, res: Response) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  // Send an initial event
  res.write(`data: ${JSON.stringify({ id: Date.now(), message: 'Connected to activity feed' })}\n\n`);

  const intervalId = setInterval(() => {
    const events = ['User updated task', 'Project deployed', 'New comment added', 'Meeting scheduled'];
    const randomEvent = events[Math.floor(Math.random() * events.length)];
    res.write(`data: ${JSON.stringify({ id: Date.now(), message: randomEvent, time: new Date().toISOString() })}\n\n`);
  }, 5000);

  req.on('close', () => {
    clearInterval(intervalId);
  });
});

// 7.6 WebSockets
wss.on('connection', (ws) => {
  console.log('WS Client connected');
  ws.on('message', (message) => {
    console.log('received: %s', message);
  });
  ws.on('close', () => console.log('WS Client disconnected'));
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
