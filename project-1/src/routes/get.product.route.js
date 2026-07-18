import { Router } from "express";
import getProductController from "../controller/get.product.control.js";

const getProductRouter=Router();
getProductRouter.get('/get',getProductController);
export default getProductRouter;