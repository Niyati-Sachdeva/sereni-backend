import {prisma} from '../prisma.js';

export const createJournal = async (req,res)=>{
    try{
        const { title,content}=req.body;
        const userId=req.userId;
if(!title||!content){
    return res.status(400).json({error: 'Title and content are required'});

} const newJournal=await prisma.journal.create({
    data:{
        title,
        content,
        userId,
    }
});
res.status(201).json({message:'Journal saved',journal:newJournal});
    }catch(error){
        console.error(error);
        res.status(500).json({error:'Server error'});
    }
};
export const  getJournals=async(req,res)=>{
    try{
        const userId=req.userId;
        const journals =await prisma.journal.findMany({
            where:{
                userId:userId,
            },

        });
        res.status(200).json({journals});
    }catch(error){
        console.error(error);
        res.status(500).json({error:'server error'})
    }
}