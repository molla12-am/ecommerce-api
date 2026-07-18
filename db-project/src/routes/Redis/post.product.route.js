import { Router } from "express";
import product from '../../schema/product.schema.js'

const postProductRouter = Router();
postProductRouter.post('/', async (req, res, next) => {
    try {
        const newProduct = await product.insertMany(req.body);
        res.status(201).json(newProduct);
    } catch (error) {
        console.log('error found to create the product', error.message);
        next(error);
    }

});
export default postProductRouter;