
import  mongoose ,{Schema} from "mongoose";

const orderSchema=new Schema({

userId:{type:String,
    required:true

},
amount:{
    type:Number,
    required:true
},

category:{
    type:String,
    required:true
},
status:{
    type:String,
    enum:['completed', 'pending'],
    required:true

}

});

export default mongoose.model('order',orderSchema);