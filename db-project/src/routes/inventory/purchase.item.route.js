import { Router } from "express";
import mongoose from "mongoose";
import {  wallet, inventory } from "../../schema/wallet.schema.js";
const purchaseRoute=Router();
purchaseRoute.post('/purchase-item',async(req,res,next)=>{

    let session = null;
try {
    const { userId, itemId, cost }=req.body;

    //intialize mongoose transaction session
     session= await mongoose.startSession();
     session.startTransaction();
    
    
     const Wallet=await wallet.findOneAndUpdate(
        {userId},
    
        { $inc:{balance:-cost}},
    
        { session,returnDocument: 'after'}
    );

    if(!Wallet){
       await session.abortTransaction();
       return res.status(400).json({
        mesaage:'wallet registration not found'
       });
    }
   
    //check the business logic
    
    
    if(Wallet.balance<0){
        console.log('insufficient balance');
        await session.abortTransaction();
        return res.status(400).json({
        message:'insufficient balance'
        });
    }
    
    
    const Inventory=await inventory.findOneAndUpdate(
        {itemId},
    {$inc:{StockCount:-1}},
    {session,returnDocument: 'after'}
    );


    if(!Inventory){
        await session.abortTransaction();
        return res.status(400).json({
         mesaage:'inventory item trace is not found'
        });
     }
    
    
    if(Inventory.StockCount<0){
        await session.abortTransaction();
        return res.status(400).json({
            message:'please add to product first'
        })}



        await session.commitTransaction();
        
        console.log('purchased succesfully');
        return res.status(200).json({
            message:'purchased succesfully'
        })



} catch (error) {
    
await session.abortTransaction();
res.status(400).json({
    message:'the session is cancelled',
    reason:error.message
});
} finally{
    session.endSession();
}
});
export default purchaseRoute;