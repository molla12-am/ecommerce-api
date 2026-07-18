import express from 'express';
import { TimeoutError,ValidationError,NotFoundError } from './global-error-handler.js';
import order from './model.js';

const app=express();
app.use(express.json());

app.get('/get-document/:userId', async(req,res,next)=>{

    const {userId}=req.params;

    try {

        const analytics= await order.aggregate([

            {
                $match:{userId:userId}
            },
            
            {
                $match:{
                    status:'completed'
                }
            },
            
            {
                $group:{
                    _id:'$category',
                    totalSpent:{$sum:'$amount' },
                    totalCount:{$sum:1}
                }
            },
            {
                $sort:{totalSpent:1
                }
            },
            {
                $project:{
                    _id:0,
                    category:'$_id',
                    totalSpent:1,
                    totalCount:1
                }
            }
            
            
                ]);

                res.status(200).json({
                    userId,
                    analytics
                })

        
    } catch (error) {
        
        return next(error);
    }


});


app.post('/post-document', async(req,res,next)=>{

    const ac=new AbortController();
    const {signal}=ac;

   req.on('close',
    ()=>{ac.abort();})
    

if(!Array.isArray(req.body)||req.body.length===0){
    return res.status(409).json({
        message:'please enter the data '
    });
}
   
  for(const doc of req.body){
    if(!doc.userId||!doc.amount||!doc.category||!doc.status){
        return next(new NotFoundError('all fields are required'));
    }
  }
   



try {
    
   await order.insertMany(req.body);

    return res.status(200).json({
        message:'sucessfully sent'
    })
} catch (error) {
    next(error);


}
   

    

   
});



app.use((err,req,res,next)=>{

    console.error('global error:', err);

    if(res.headersSent){
        return next(err);
    }

    if(err.name==='AbortError'){
        console.log('AbortError');
        return res.status(404).json({
            message:"the user close the request"
        });
    }


    if (err.name === 'ValidationError') {
        return res.status(400).json({
            error: err.message,
            name: 'ValidationError',
            hint: 'The data structure or types sent do not match the database schema.'
        });
    }

if(err instanceof TimeoutError|| err instanceof NotFoundError||err instanceof ValidationError){

   return res.status(err.statusCode).json({

        error:err.message,
name:err.name,
hint:err.hint
    })

};

return res.status(500).json({
    message:'internal server error',
    
})


})

export default app;