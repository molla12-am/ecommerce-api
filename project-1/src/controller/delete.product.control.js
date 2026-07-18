import product from '../model/product.model.js'
const deleteProductControl=async(req,res)=>{

    try {
        const {id}=req.params;
        if(!id){
            return res.status(400).json({
                message:"the product does not found"
            });
        }

        const deletedProduct= await product.findByIdAndDelete(id);


        res.status(201).json({
            message:"deleted succesfully",
            deletedProduct
        })
    } catch (error) {
        res.status(500).json({
            message:"internal server error"
        })
    }

}

export default deleteProductControl;