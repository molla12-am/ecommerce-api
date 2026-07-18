import mongoose,{Schema} from "mongoose";



const authorSchema = new Schema({

    authorId:{
        type:String,
        required:true,
        trim:true,
        unique:true
    },
name:{
    type:String,
    required:true,
    trim:true,
    lowercase:true
},
country:{
    type:String,
    required:true,
    trim:true
},
academicStatus:{
    type:String,
    required:true,
    trim:true,
    lowercase:true
   
}
},

{
    timestamps:false,
    toJSON:{
        transform:function(doc,ret){

            delete ret.__v;
            return  ret;
        }
    }
}

);

const bookSchema=new Schema({

    author:{
        type:Schema.Types.ObjectId,
        ref:'author',
        trim:true,
        lowercase:true
    },

    bookName:{
        type:String,
        trim:true,
        lowercase:true

    },
    year:{
        type:Number

    },

    price:{
type:Number

    },
    aboutAuthor:{
        type:String,
        trim:true,
        lowercase:true
    },

},

    {

        timestamps:false,
        toJSON:{
            transform :function(doc,ret) {
            delete ret.__v;
            return ret;
         }
    }
    }
);





export const book =mongoose.model('book',bookSchema);
export const author=mongoose.model('author',authorSchema);