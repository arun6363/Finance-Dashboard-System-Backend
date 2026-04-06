import db from "../database/db.js"


import bcrypt from "bcryptjs"


export const createUserService = async ({email,password,role,status})=>{


    const [existingUser] = await db.query("select email from users where email = ?",[email])

    if(existingUser.length === 1)
        return {"status":409,"message":"User with this email already exsits"};

    const hashedpassword = await bcrypt.hash(password,10);
    let sqlQuery;
    let values;

    if(role && status){
        sqlQuery = "Insert into users(email,password,role,status) values(?,?,?,?)";
        values = [email,hashedpassword,role,status];
    }
    else if(!role && status){
        sqlQuery = "Insert into users(email,password,status) values(?,?,?)";
        values = [email,hashedpassword,status];
    }
    else if(role && !status){
        sqlQuery = "Insert into users(email,password,role) values(?,?,?)";
        values = [email,hashedpassword,role];
    }
    else{
        sqlQuery = "Insert into users(email,password) values(?,?)";
        values = [email,hashedpassword];
    }

    const [result] = await db.query(sqlQuery,values);
    return {"status":201,"message":"User created successfully"};

}

export const usersService = async (params)=>{

    const {role,status} = params;

    let fields = [];
    let values = [];

    if(role !== undefined){
        fields.push("role = ?");
        values.push(role);
    }

    if(status !== undefined){
        fields.push("status = ?");
        values.push(status);
    }

    let sqlQuery = `SELECT * FROM users`;

    if (fields.length > 0) {
        sqlQuery += ` WHERE ` + fields.join(" AND ");
    }
    // const sqlQuery = `select * from users where ${fields.join(" and ")}`;
    const [users] = await db.query(sqlQuery,values);
    
    // const sqlQuery = "select * from users where role  = ? and status = ?"
    // const [users] = await db.query(sqlQuery,[role,status]);

    if(users.length === 0)
        return {"status":404,"message":" No records found"}
    return {"status":200,"message":users}
}

export const getUserService = async (email)=>{

    const sql = "select * from users where email = ?"
    const [user] = await db.query(sql,[email]);

    if(user.length ===1)
        return {"status":200,"message":user[0]};

    return {"status":404,"message":"User doesnt exist"};


}

export const updateUserService = async ({role,status},id)=>{

    let sqlQuery = "update users set role = ?, status = ? where email = ?";
    let values = [role,status,id];

    if(role && !status){
        sqlQuery = "update users set role = ? where email = ?";
        values = [role,id];
    }
    else if(status && !role){
         sqlQuery = "update users set status = ? where email = ?";
        values = [status,id];
    }


    const [result] = await db.query(sqlQuery,values);

    if(result.affectedRows == 1)
        return {"status":200,"message":"User updated Successfully"};


    return {"status":404,"message":"User doesnt exsit"};

}

export const deleteUserService = async (id)=>{


    const [result] = await db.query("delete from users where email = ?",[id]);

    if(result.affectedRows == 1)
        return {"status":200,"message":"user deleted Successfully"};

    return {"status":404,"message":"User doesnt exsits"};

}