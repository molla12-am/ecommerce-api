import putProductControl from "../controller/put.product.control.js";
import { Router } from "express";
const putProductRouter=Router();
putProductRouter.put('/:id',putProductControl);
export default putProductRouter;