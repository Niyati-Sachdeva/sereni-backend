import {prisma} from '../prisma.js';
export const createMood=async(req,res)=>{
    try{
        const{mood,note}=req.body;
        const userId=req.userId;
        if(!mood){
            return res.status(400).json({error:'Mood is required'});
        }
        const newMood=await prisma.mood.create({
            data:
            {
             mood,
             note,
             userId   ,
            },
        });
        res.status(201).json({message:'Mood saved Sucessfully',mood:newMood});
    }catch(error){
        console.error(error);
        res.status(500).json({error:'Server error'});
    }
};
export const  getMoods=async(req,res)=>{
    try{
        const userId=req.userId;
        const moods=await prisma.mood.findMany({
            where:{
                userId:userId,
            },
            orderBy:{
                createdAt:'desc',

            },
        });
        res.status(200).json({moods});

    }catch(error){
        console.error(error);
        res.status(500).json({error:'server error'});
    }
};