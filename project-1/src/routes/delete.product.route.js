import deleteProductControl from "../controller/delete.product.control.js";
import { Router } from "express";

const deleteProductRouter=Router();
deleteProductRouter.delete('/:id',deleteProductControl);
export default deleteProductRouter;