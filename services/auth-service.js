import db from "../database/db.js"


import bcrypt from "bcryptjs"
import { generateJwtToken } from "../utils/utils.js"


export const loginService = async ({email,password})=>{

    const sql = "select email,password,role,status from users where email = ?"
    const [user] = await db.query(sql,[email]);

    if(user.length === 0)
        return {"status":404,"mesaage":"Invalid email or password"}

    const match = await bcrypt.compare(password,user[0].password);
    if(!match)
        return {"status":401,"message":"Invalid email or password"}



    const token =  generateJwtToken (user[0].email,user[0].role,user[0].status)
    return {"status":200,"token":token}
}


// export const registerService = async ({email,password,role,status})=>{


//     const [existingUser] = await db.query("select email from users where email = ?",[email])

//     if(existingUser.length === 1)
//         return {"status":400,"message":"Email exsits already"};

//     const hashedpassword = await bcrypt.hash(password,10);
//     let sqlQuery;
//     let values;

//     if(role && status){
//         sqlQuery = "Insert into users(email,password,role,status) values(?,?,?,?)";
//         values = [email,hashedpassword,role,status];
//     }
//     else if(!role && status){
//         sqlQuery = "Insert into users(email,password,status) values(?,?,?)";
//         values = [email,hashedpassword,status];
//     }
//     else if(role && !status){
//         sqlQuery = "Insert into users(email,password,role) values(?,?,?)";
//         values = [email,hashedpassword,role];
//     }
//     else{
//         sqlQuery = "Insert into users(email,password) values(?,?)";
//         values = [email,hashedpassword];
//     }

//     const [result] = await db.query(sqlQuery,values);
//     return {"status":201,"message":"user created Successfully"};

// }