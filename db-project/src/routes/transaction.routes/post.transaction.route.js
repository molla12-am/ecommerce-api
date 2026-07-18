import { Router } from "express";
import Payment from '../../schema/transaction.schema.js'

const postTransactionRoute=Router();
postTransactionRoute.post('/',async(req,res,next)=>{

try {
    
    const createdTransaction= await Payment.create(req.body);
return res.status(200).json({
    message:
    'successfully created'
})
} catch (error) {
    console.error('failed',error.message);
    return res.status(400).json({
        message:
        'internal servwer error'
    });

    next(error);

}


});
export default postTransactionRoute;