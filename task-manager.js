import express from 'express';

const app = express();
app.use(express.json());
// Custom Middleware: Request Logger
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} request received for ${req.url}`);
    
    // next() ko call karna zaroori hai, warna request yahi ruk jayegi!
    next(); 
});

const PORT = 3000;

// Ek dummy array jo hamara "database" banega
let tasks = [ 
    { id: 1, title: "Complete Node.js Day 1", status: "done" },
    { id: 2, title: "Complete Express and V2 Sereni", status: "pending" }
];


// GET Route: Saare tasks dikhao (with optional filter)
app.get('/tasks', (req, res) => {
    // Query parameters nikalo
    const { status } = req.query;

    let filteredTasks = tasks;

    // Agar user ne status filter bheja hai, toh array ko filter karo
    if (status) {
        filteredTasks = tasks.filter(t => t.status === status);
    }

    res.json({
        success: true,
        count: filteredTasks.length,
        data: filteredTasks
    });
});
// GET Route 2: Ek specific task dikhao ID ke basis pe
app.get('/tasks/:id', (req, res) => {
    // URL se ID nikalo
    const taskId = parseInt(req.params.id); // string "1" ko number 1 mein badal deta hai
    
    // Array mein se wo task dhundo jiski id match karti ho
    const task = tasks.find(t => t.id === taskId);
    
    // Task mil gaya ya nahi?
    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    // Task mil gaya, toh bhej do
    res.json({
        success: true,
        data: task
    });
});
// POST Route: Naya task create karo
app.post('/tasks', (req, res) => {
    // 1. Body se data nikalo
    const { title, status } = req.body;

    // 2. Validation (kya title bheja hai?)
    if (!title) {
        return res.status(400).json({
            success: false,
            message: "Title is required!"
        });
    }

    // 3. Naya task object banao
    const newTask = {
        id: tasks.length + 1, // Simple ID generation (baad mein improve karenge)
        title: title,
        status: status || "pending" // Agar status nahi bheja, toh default "pending"
    };

    // 4. Array mein push karo (Database mein save kiya)
    tasks.push(newTask);

    // 5. 201 Created status ke saath response bhejo
    res.status(201).json({
        success: true,
        data: newTask
    });
});
// Server start
app.listen(PORT, () => {
    console.log(`Task Manager running on port ${PORT}`);
});