import product from '../model/product.model.js'
const getProductControl=async(req,res)=>{
try {
    const getProduct=await product.find();
    res.status(201).json(getProduct);
} catch (error) {
    res.status(500).json({
        message:"internal server error"
    })
}

}
export default getProductControl;