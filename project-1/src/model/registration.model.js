import mongoose from "mongoose";
import bcrypt from "bcrypt";
const registrationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    
    phone: {
        type: Number,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    zip: {
        type: Number,
        required: true
    },
    country: {
        type: String,
        required: true
}},
{timestamps: true}

);

registrationSchema.virtual("confirmPassword")
.set(function(value){this._confirmPassword=value;})
.get(function(){this._confirmPassword;})

registrationSchema.pre("save", async function(res) {


    if(!this.isModified("password")) {
        return ;
    }
    if(this.password!==this.confirmPassword){
        return ;
    }

    this.password = await bcrypt.hash(this.password, 10);
    this.confirmPassword = undefined;

});
export default mongoose.model("Registration", registrationSchema);