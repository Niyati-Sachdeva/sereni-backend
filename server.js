import http from 'http';

// 1. Server create karna
const server = http.createServer((req, res) => {
    
    // Sabhi responses ko JSON batane ke liye header set karo
    res.setHeader('Content-Type', 'application/json');

    // 2. Routing Logic (if/else)
    
    // Route 1: Home page
    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200); // 200 = OK
        res.end(JSON.stringify({ 
            message: "Welcome to Sereni Space Backend!", 
            status: "Running" 
        }));
    } 
    // Route 2: Health check
    else if (req.url === '/health' && req.method === 'GET') {
        res.writeHead(200); 
        res.end(JSON.stringify({ 
            status: "Server is healthy", 
            uptime: "100%" 
        }));
    } 
    // Route 3: Unknown routes (404 Not Found)
    else {
        res.writeHead(404); // 404 = Not Found
        res.end(JSON.stringify({ 
            error: "Route not found", 
            hint: "Try / or /health" 
        }));
    }
});

// 3. Server ko port 3000 pe start karna
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});