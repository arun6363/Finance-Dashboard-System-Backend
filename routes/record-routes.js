import express from "express"
import * as controller from "../controllers/record-controller.js"
import { authenticateRecordsRoute, authenticateRoute, tokenValidation } from "../middlewares/auth-middleware.js";
import { recordValidation, updateUserValidation } from "../middlewares/validation-middleware.js";
import { registerValidation } from "../middlewares/validation-middleware.js";

const router = express.Router();

router.post("/", authenticateRoute,recordValidation, controller.createRecord);
router.get("/:id", authenticateRoute, controller.getRecord);
router.patch("/:id", authenticateRoute,controller.updateRecord);
router.delete("/:id", authenticateRoute, controller.deleteRecord);
router.get("/", authenticateRecordsRoute,controller.getRecords);


export default router;