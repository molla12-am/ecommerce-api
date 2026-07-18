import registrationController from "../controller/registration.control.js";
import router from "express";
const registrationRouter = router();
registrationRouter.post("/register", registrationController);
export default registrationRouter;