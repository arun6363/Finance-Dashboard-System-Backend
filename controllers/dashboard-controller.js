
import {dashboardService} from "../services/dashboard-service.js"

export const dashboard = async (req,res)=>{

    const result = await dashboardService();

    return res.status(result.status).json({"dashboard":result.message})
}

