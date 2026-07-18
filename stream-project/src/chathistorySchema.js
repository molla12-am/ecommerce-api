import mongoose,{Schema, trusted} from 'mongoose';


const partSchema= new Schema({
    text:{
        type:String,
        required:true,
        trim:true
    },
    _id:false
});


const messageSchema= new Schema({
    role:{
        type:String,
        required:true,
        enum:['user','model']
    },
    parts:{
        type:[partSchema],
        required:true
    }
})

const conversationSchema=new Schema({

userId:{
    type:String,
    required:true,
    unique:true,
    trim:true

},

messages:{
    type:[messageSchema],
    required:true,
    trim:true,
    default:[]
}


});

export default mongoose.model('conversation',conversationSchema);

