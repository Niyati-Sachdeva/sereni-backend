import express from 'express';
//initialization of express
const app = express();
//middleware
app.use(express.json());
app.get('/health',(req,res)=>{
    res.status(200).json({
        status:"ok",
        message:"Sereni Space API is running properly"
    });
});
export default app;
