

import { isValidEmail ,isValidRole,isValidStatus, isValidType} from "../utils/utils.js";


export const loginValidation =async ( req,res,next )=>{

    if(!req.body)
        return res.status(400).json({"message":"Email and password are required"});

    const {email,password} = req.body;

    if(!email)
        return res.status(400).json({"message":"Email is required"});

    if(!password)
        res.status(400).json({"message":"Password is required"});

    if(!isValidEmail(email))
        res.status(400).json({"message":"enter correct email"});

    next();
}


export const registerValidation =async ( req,res,next )=>{

    if(!req.body)
        return res.status(400).json({"message":"Email and password are required"});

    const {email,password,role,status} = req.body;
    
    if(!email)
        return res.status(400).json({"message":"Email is required"});

    if(!password)
        res.status(400).json({"message":"Password is required"});

    if(!isValidEmail(email))
        res.status(400).json({"message":"enter correct email"});

    if(role && (isValidRole(role)) === false){
        return res.status(400).json({"msg":"Invalid role type"})
    }

    if(status && (isValidStatus(status) === false)){
        return res.status(400).json({"msg":"Invalid Status type"})
    }

    next();
}


export const updateUserValidation =async ( req,res,next )=>{

    if(!req.body)
        return res.status(400).json({"message":"role or status is required"});

    const {role,status} = req.body;

    if(!role && !status){
        return res.status(400).json({"message":"role or status is required"});
    }
    
    if(role && (isValidRole(role)) === false){
        return res.status(400).json({"message":"Invalid role type"})
    }

    if(status && (isValidStatus(status) === false)){
        return res.status(400).json({"message":"Invalid Status type"})
    }

    next();
}

export const recordValidation = async (req,res,next)=>{


    const {type,amount,category} = req.body;

    if(!type || !amount || !category)
          res.status(400).json({"message":"Type, amount and category are required"});

    if(type && isValidType(type) == false){
        return res.status(400).json({"message":"Invalid type"})
    }

    next();
}  



