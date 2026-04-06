
import { getUserService,usersService ,createUserService,updateUserService,deleteUserService} from "../services/user-service.js";


export const createUser = async (req,res)=>{

    const result = await createUserService(req.body);

    res.status(result.status).json({"message":result.message});
}


export const users = async (req,res)=>{

    const params = req.query;
    
    const result = await usersService(params);

    res.status(result.status).json({"users":result.message});
}

export const getUser = async (req,res)=>{

    // console.log(req.params.id)
    const result = await getUserService(req.params.id);

    console.log(result);
    res.status(result.status).json({"user":result.message});
}


export const  updateUser = async (req,res)=>{

    const result = await updateUserService(req.body,req.params.id);

    res.status(result.status).json({"message":result.message});
}


export const deleteUser = async (req,res)=>{

    const result = await deleteUserService(req.params.id);

    res.status(result.status).json({"message":result.message});
}