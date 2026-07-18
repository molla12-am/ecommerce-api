import product from '../model/product.model.js';

const productController=async(req,res)=>{

const {id,name, price, category, stockQuantity,  description}=req.body;
if(!id,!name||!price||!category||!stockQuantity ||!description)
    return res.status(400).json({message:"all fields are required"});
try {
    const newProduct=await product.create({id,name, price, category, stockQuantity,  description});
    res.status(201).json(newProduct);
} catch (error) {
    res.status(500).json({message:"internal server error"})
}

};

export default productController;