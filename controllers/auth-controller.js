import {loginService}from "../services/auth-service.js"


export const login = async (req,res)=>{

    // console.log(req.body);
    const result = await loginService(req.body);

    console.log(result);

    if(result.status != 200)
        return res.status(result.status).json({"message":result.message});

    res.cookie("jwt_token",result.token,{
        httpOnly : true,
        secure : true,
        sameSite : "lax",
        maxAge : 7 * 24 * 60 * 60 * 1000,
    })
    // res.setHeader("Authorization", `Bearer ${result.token}`);
    return res.status(result.status).json({"message":"Login Succesfull","token":result.token});
}

// export const register = async (req,res)=>{

//     const result = await registerService(req.body);

//     res.status(result.status).json({"meassage":result.message});
// }