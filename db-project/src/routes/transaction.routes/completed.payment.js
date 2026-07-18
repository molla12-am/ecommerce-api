import { Router } from "express";
import Payment from '../../schema/transaction.schema.js';
const completedPaymentRoute=Router();
completedPaymentRoute.get('/',async(req,res,next)=>{
// crucial bcz  i use memory server it resets every time
    //await Payment.syncIndexes();

    try {

       const  select=await Payment.findOne({status:'completed'});
       const targetedUser=select.userId;

       const result= await Payment.find({
        userId:targetedUser,
            status:'completed'
        }).sort({createdAt:-1})
       .explain('executionStats');

        

     

    
          
          return res.status(200).json({
             message:'succed',
        result
          })

    } catch (error) {
        console.error('failed',error.message);
        next(error);
    }

});

export default completedPaymentRoute;