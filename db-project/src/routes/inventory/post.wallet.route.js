import { Router } from "express";
import { wallet ,inventory} from "../../schema/wallet.schema.js";
const postWalletRoute=Router();
const postInventoryRoute=Router();



postWalletRoute.post('/create-wallet',async(req,res,next)=>{

    try {
        const {userId,balance}=req.body;

      const Wallet= await wallet.create({
            userId,
            balance

        });

        return res.status(200).json({
            message:'created succesfully',
Wallet
        })

        
    } catch (error) {
        console.log('error found',error.message);
        next(error);
    }
   

});

postInventoryRoute.post('/create-inventory',async(req,res,next)=>{

    try {
        const {itemId,StockCount}=req.body;

        const Inventory=await inventory.create({
            itemId,
            StockCount
        });


        return res.status(200).json({
            message:'created succesfully',
Inventory
        })
        
    } catch (error) {
        console.log('error found',error.message);
        next(error);
    }
   

});

export {postInventoryRoute,postWalletRoute};