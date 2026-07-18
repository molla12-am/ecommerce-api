import product from '../model/product.model.js'
const putProductControl=async(req,res)=>{
try {

    const{id}= req.params;

    const updateProduct=await product.findByIdAndUpdate(
        id,
        req.body,
        {new:true,runValidators:true}
    );
    if(!updateProduct) return res.status(400).json({message:"the product does not found"});
    res.status(500).json({message:'updated succesfullu',updateProduct});

    
} catch (error) {
    res.status(500).json({message:'internal server error'})
}
   
}

export default putProductControl;