import jwt from "jsonwebtoken"
import dotenv from 'dotenv'
dotenv.config()

const generateJwtToken = (email,role,status)=>{

    return jwt.sign({email,role,status},process.env.JWT_SECRET_KEY,{expiresIn:"7d"})
}

const isValidEmail = (email) => {
  const emailRegex = /^[a-zA-Z0-9.]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}

const isValidRole = (role) => {
    const valid_roles = ['VIEWER','ANALYST','ADMIN'];
    return valid_roles.includes(role) ;
}

const isValidStatus = (status) => {
    const valid_status = ["ACTIVE","INACTIVE"];
    return valid_status.includes(status) ;
}

const isValidType = (type) => {
    const valid_types = ["INCOME","EXPENSE"];
    return valid_types.includes(type) ;
}

const getExpiryTime = ()=>{
    const currdate = new Date();
    const expiryDate = new Date(currdate.setDate(currdate.getDate() +7 ));
    return expiryDate;
}


export {generateJwtToken,isValidEmail,isValidRole,isValidStatus,getExpiryTime,isValidType}