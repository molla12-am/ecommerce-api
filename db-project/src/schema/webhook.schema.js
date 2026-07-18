import mongoose ,{Schema} from "mongoose";
import { type } from "node:os";

const jobSchema= new Schema({
    jobId:{
        type:String,
        required:true,
        unique:true
    },
    status:{
        type:String,
        required:true,
        enum:['pending','completed','failed'],
        default:'pending'
    },
    resultData:{
        type:Schema.Types.Mixed,//allowing nested array of result displayed
        default:null
    },
    updatedAt:{
        type:Date,
        default:Date.now
    }

});

export default mongoose.model('job',jobSchema);