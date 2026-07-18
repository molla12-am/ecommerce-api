import { Router } from "express";
import productController from "../controller/post.product.control.js";

const postProductRouter=Router();
postProductRouter.post('/post',productController);
export default postProductRouter;