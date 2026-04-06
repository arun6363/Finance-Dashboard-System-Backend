import express from "express"
import * as controller from "../controllers/dashboard-controller.js"
import { authenticateDashboardRoute,  } from "../middlewares/auth-middleware.js"

const router = express.Router()


router.get("/",authenticateDashboardRoute,controller.dashboard)


export default router;