import { Router } from "express"
import {author } from "../../schema/book.shema.js";

const postAuthorRoute=Router();
postAuthorRoute.post('/',async(req,res,next)=>{

const {authorId,name,academicStatus,country}=req.body;

try {
 const newAuthor=  await author.create({
    authorId:authorId,
    name:name,
    academicStatus:academicStatus,
    country:country
 })

return res.status(200).json({
    message:'sucessfully created',
    newAuthor

})
    
} catch (error) {
    console.log('failed',error.message);
    next(error);
}



});
export default postAuthorRoute;