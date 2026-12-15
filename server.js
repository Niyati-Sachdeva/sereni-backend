import dotenv from 'dotenv';
import app from './app.js';
dotenv.config();
const PORT= process.env.PORT|| 3000;
//server start
app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT} `);
    console.log(`environment is set to: ${process.env.NODE_ENV || 'development'}`);
});