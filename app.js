import express from 'express';
import authRoutes from './src/routes/authRoutes.js';
import userRoutes from './src/routes/userRoutes.js';
import moodRoutes from './src/routes/moodRoutes.js';
import journalRoutes from './src/routes/journalRoutes.js';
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
app.use('/users',userRoutes);
app.use('/moods',moodRoutes);
app.use('/journals',journalRoutes);
export default app;


