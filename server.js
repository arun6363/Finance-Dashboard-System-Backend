import express, { urlencoded } from "express"
import authroutes from "./routes/auth-routes.js"
import userroutes from "./routes/user-routes.js"
import recordroutes from "./routes/record-routes.js"
import dashboardroutes from "./routes/dashboard-routes.js"
import cookieParser from "cookie-parser";

const app = express();


// Middlewares
app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
app.use("/auth",authroutes)
app.use("/users",userroutes)
app.use("/records",recordroutes)
app.use("/dashboard",dashboardroutes)

app.get("/",(req,res)=>{
    res.send("Hello from server");
})


// server
app.listen(3000,()=>{
    console.log("Server running on port 3000");
})