import dotenv from "dotenv"
import jwt from "jsonwebtoken"

dotenv.config();

export const tokenValidation = async (req,res,next)=>{

     try {
        const authHeader = req.headers.authorization;

        // console.log(authHeader);

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Authentication required" });
        }

        const token = authHeader.split(" ")[1];
        // console.log(token);

        const decoded = await jwt.verify(token, process.env.JWT_SECRET_KEY);
        console.log(decoded);

        req.user = decoded; // optional but useful

        next();
    } catch (e) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }


    // try{
    //     const token = req.cookies.jwt_token;
    //     console.log(token);

    //     if(!token){
    //         res.status(400).json({"message":"No token provided"})
    //     }

    //     const decoded = await jwt.verify(token,process.env.JWT_SECRET_KEY);
    //     console.log(decoded);
        
    //     // res.status(200).json({"message":"Login successfull token"})
    //     next();
    // }
    // catch(e){
    //     res.status(404).json({"Message":"Invalid token or Token Expired"})
    // }
}



export const authenticateRoute = async (req,res,next)=>{

     try {
        const authHeader = req.headers.authorization;

        // console.log(authHeader);

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Authentication required" });
        }

        const token = authHeader.split(" ")[1];

        const decoded = await jwt.verify(token, process.env.JWT_SECRET_KEY);


        if(decoded.role !== "ADMIN")
            return res.status(403).json({"message":"You don't have permission"});

        if(decoded.status !== "ACTIVE")
            res.status(403).json({"message":"your account is disabled "})

        
        req.user = decoded; // optional but useful

        next();
    } catch (e) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}



export const authenticateRecordsRoute = async (req,res,next)=>{

     try {
        const authHeader = req.headers.authorization;

        // console.log(authHeader);

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Authentication required" });
        }

        const token = authHeader.split(" ")[1];

        const decoded = await jwt.verify(token, process.env.JWT_SECRET_KEY);

        console.log(decoded)
        if(decoded.status !== "ACTIVE")
            return res.status(403).json({"message":"your account is disabled "})

        req.user = decoded; // optional but useful

        next();
    } catch (e) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}


export const authenticateDashboardRoute = async (req,res,next)=>{

     try {
        const authHeader = req.headers.authorization;

        // console.log(authHeader);

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Authentication required" });
        }

        const token = authHeader.split(" ")[1];

        const decoded = await jwt.verify(token, process.env.JWT_SECRET_KEY);

        console.log(decoded)

        if(decoded.role !== "ADMIN" && decoded.role !== "ANALYST")
            return res.status(403).json({"message":"You don't have permission"});

        if(decoded.status !== "ACTIVE")
            return res.status(403).json({"message":"your account is disabled "})
        req.user = decoded; 

        next();
    } catch (e) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}

