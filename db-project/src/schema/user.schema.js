import mongoose ,{Schema}from "mongoose";
import bcrypt, { compare } from 'bcrypt';

// create user schema
const userSchema= new Schema({

    firstName:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        max:20,
        min:1
    },
    lastName:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        max:20,
        min:1
    },
    email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        unique:true,
        max:25,
        min:8
    },
    password:{
        type:String,
        required:true,
        max:15,
        min:6   
    }
    },
    {
        timestamps:true,
        toJSON:{
            Virtuals:true,
            transform:function(doc,ret){
                    delete ret.password;
                    delete ret._id;
                    delete ret.createdAt;
                    delete ret.updatedAt;
                    delete ret.__v;
                    return ret;                  
            }
        }
    });
    
    
    const salt_solid=10;
    
   userSchema.pre("save", async function(){
if(!this.isModified('password'))return;
try {
    this.password = await bcrypt.hash(this.password,salt_solid);
} catch (error) {
    throw new Error(`hashing failed:${error.message}`);
}
    });

    

userSchema.virtual('fullName').get(function(){
    return`${this.firstName} ${this.lastName}`
});


    userSchema.methods.comparePassword=function(candidatePassword){
        return bcrypt.compare(candidatePassword,this.password);
    }


    export default mongoose.model('User',userSchema);