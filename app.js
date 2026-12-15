import express from 'express';
import authRoutes from './src/routes/authRoutes.js';
//initialization of express
const app = express();
//middleware
app.use(express.json());
app.get('/health',(req,res)=>{
    res.status(200).json({
        status:"ok",
    });
});
app.use('/auth',authRoutes);
export default app;
