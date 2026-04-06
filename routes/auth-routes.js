import express from "express"
import * as controller from "../controllers/auth-controller.js"
// import { tokenValidation } from "../middlewares/auth-middleware.js";
import { loginValidation, registerValidation } from "../middlewares/validation-middleware.js";

const router = express.Router();

router.post("/login",loginValidation,controller.login);
// router.post("/register",tokenValidation,registerValidation,controller.register);

export default router;