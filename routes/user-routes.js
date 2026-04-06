import express from "express"
import * as controller from "../controllers/user-controller.js"
import { authenticateRoute, tokenValidation } from "../middlewares/auth-middleware.js";
import { updateUserValidation } from "../middlewares/validation-middleware.js";
import { registerValidation } from "../middlewares/validation-middleware.js";

const router = express.Router();

router.post("/",authenticateRoute,registerValidation, controller.createUser);
router.get("/:id", authenticateRoute, controller.getUser);
router.patch("/:id", authenticateRoute, updateUserValidation,controller.updateUser);
router.delete("/:id", authenticateRoute, controller.deleteUser);
router.get("/", authenticateRoute, controller.users);


export default router;