const express = require('express');
const cors = require('cors');

const app = express();

// Настройка CORS
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type']
}));

// Парсинг JSON
app.use(express.json());

// Middleware для установки кодировки UTF-8
app.use((req, res, next) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    next();
});

let todos = [];
let currentId = 1;

// 1. GET /todos - получить все задачи
app.get('/todos', (req, res) => {
    res.json(todos);
});

// 2. POST /todos - создать новую задачу
app.post('/todos', (req, res) => {
    const { title, description } = req.body;
    
    if (!title) {
        return res.status(400).json({ error: 'Title is required' });
    }
    
    const newTodo = {
        id: currentId++,
        title: title,
        description: description || '',
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

// 3. GET /todos/:id - получить задачу по ID
app.get('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);
    
    if (!todo) {
        return res.status(404).json({ error: 'Todo not found' });
    }
    
    res.json(todo);
});

// 4. PUT /todos/:id - обновить задачу
app.put('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todoIndex = todos.findIndex(t => t.id === id);
    
    if (todoIndex === -1) {
        return res.status(404).json({ error: 'Todo not found' });
    }
    
    todos[todoIndex] = { ...todos[todoIndex], ...req.body };
    res.json(todos[todoIndex]);
});

// 5. DELETE /todos/:id - удалить задачу
app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = todos.length;
    todos = todos.filter(t => t.id !== id);
    
    if (todos.length === initialLength) {
        return res.status(404).json({ error: 'Todo not found' });
    }
    
    res.json({ message: 'Todo deleted successfully' });
});

// Корневой маршрут
app.get('/', (req, res) => {
    res.json({ 
        message: 'Todo API is running!',
        timestamp: new Date().toISOString(),
        endpoints: [
            'GET    /todos',
            'POST   /todos',
            'GET    /todos/:id',
            'PUT    /todos/:id',
            'DELETE /todos/:id'
        ]
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log('✅ Сервер запущен на порту ' + PORT);
    console.log('Доступно по адресу: http://localhost:' + PORT);
});