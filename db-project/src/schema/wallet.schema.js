import mongoose,{Schema} from "mongoose";


const walletSchema=new Schema({
    userId:{
        type:String,
        unique:true,
        required:true
    },
    balance:{
        type:Number,
        required:true
    }
});


const inventorySchema=new Schema({
    itemId:{
        type:String,
        unique:true,
        required:true
    },
    StockCount:{
        type:Number,
        required:true
    }
});

export const wallet=mongoose.model('wallet',walletSchema); 
export const inventory= mongoose.model('inventory',inventorySchema); 