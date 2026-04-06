import db from "../database/db.js"

export const getRecordsService = async (page,limit,type,category)=>{

    const [total_records] = await db.query("select count(fid) as total_records from financialRecords");

    // const income = params.type;

    // const page = parseInt(page) || 1;
    // const limit = parseInt(limit) || 10;

    console.log(page,limit,category,type);
    // console.log(params)

    const offset = (page - 1) * limit;
    const pages = total_records[0].total_records/limit;

    if(page > pages && offset > total_records[0].total_records)
        return {"status":200,"message":"All records are processed"};

    let sqlQuery = "select fid,type,category,amount,description,createdDate from financialRecords"
    let values = [];
    let fields = [];


    if(type !== undefined){
        fields.push("type = ?");
        values.push(type);
    }

    if(category !== undefined){
        fields.push("category = ?");
        values.push(category);
    }

    if(fields.length > 0){
        sqlQuery += ` where ` + fields.join(" and ");
    }

    sqlQuery +=` limit ? offset ?`;
    values.push(limit);
    values.push(offset);


    console.log(sqlQuery,values)
    const [result] = await db.query(sqlQuery,values);
    // const sqlQuery = "select fid,type,category,amount,description,createdDate from financialRecords limit ? offset ?"
    // const [result] = await db.query(sqlQuery,[limit,offset]);
    console.log(result);

    if(result.length === 0)
        return {"status":404,"message":" No records found"}

    return {"status":200,"message":{result}};
}

export const recordService = async (id)=>{
    const [result] = await db.query("select fid,type,category,amount,description,createdDate from financialRecords where fid = ?",[id]);

    if(result.length === 0)
        return {"status":404,"message":"Record doesnt exists with given id"};

    return {"status":200,"message":result[0]};
}

export const updateRecordService = async ({type, amount,description,category},id)=>{


    let fields =[];
    let values = [];


    if(type !== undefined){
        fields.push("type = ?")
        values.push(type);
    }


    if(amount !== undefined){
        fields.push("amount = ?")
        values.push(amount);
    }

    if(category !== undefined){
        fields.push("category = ?")
        values.push(category);
    }

    if(description !== undefined){
        fields.push("description = ?")
        values.push(description);
    }

    let sqlQuery = `update financialRecords set ${fields.join(", ")} where fid = ?`;
    values.push(id);
    console.log(sqlQuery,values);

    const [result] = await db.query(sqlQuery,values);
    console.log(result);

    if(result.affectedRows === 1)
        return {"status":200,"message":"Record updated successfully"};

    return {"status":404,"message":"User doesnt exists with given id"};
}

export const createRecordService = async ({type, amount,description,category,date})=>{

    let sqlQuery = "insert into financialRecords (type,amount,category) values(?,?,?)";
    let values = [type,amount,category];

    if(description && date){
        sqlQuery = "insert into financialRecords (type,amount,category,description,createdDate) values(?,?,?,?,?)",
        values = [type,amount,category,description,date];
    }
    else if(!description && date){
        sqlQuery = "insert into financialRecords (type,amount,category,createdDate) values(?,?,?,?)",
        values = [type,amount,category,date];
    }
    else if(description && !date){
        sqlQuery = "insert into financialRecords (type,amount,category,description) values(?,?,?,?)",
        values = [type,amount,category,description];
    }



    const [result] = await db.query(sqlQuery,values);
    console.log(result);

    if(result.affectedRows === 1)
        return {"status":201,"message":"Record created successfully"};

    return {"status":404,"message":" Invalid request"};
}

export const deleteRecordService = async (id)=>{

    const [result] = await db.query("delete from financialRecords where fid = ?",[id]);

    if(result.affectedRows === 0)
        return {"status":404,"message":"Record doesnt exsists with given id"};

    return {"status":200,"message":"User deleted successfully"};
}