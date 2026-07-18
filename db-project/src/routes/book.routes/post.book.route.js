import { Router } from "express"
import {book,author } from "../../schema/book.shema.js";


const postBookRoute=Router();
postBookRoute.post('/',async(req,res,next)=>{   
        
try {
 const createdBook=  await book.create(req.body);
const newBook= await book.findById(createdBook._id).populate({path:'author',
    select:'name-_id'});
return res.status(200).json({
    message:'sucessfully created',
   newBook

})
    
} catch (error) {
    console.log('failed',error.message);
    next(error);
}



});
export default postBookRoute;