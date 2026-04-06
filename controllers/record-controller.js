import { getRecordsService,recordService,updateRecordService,createRecordService,deleteRecordService} from "../services/record-service.js"

export const createRecord = async (req,res)=>{
    
    // console.log(req.body)
    const result = await createRecordService(req.body);

    return res.status(result.status).json({"message":result.message});
}


export const updateRecord = async (req,res)=>{

    const result = await updateRecordService(req.body,req.params.id);

    return res.status(result.status).json({"message":result.message});
}

export const deleteRecord = async (req,res)=>{
    
    const result = await deleteRecordService(req.params.id);

    return res.status(result.status).json({"message":result.message});
}

export const getRecord = async (req,res)=>{

    const result = await recordService(req.params.id);

    if(result.status != 200 )
        return res.status(result.status).json({"message":result.message});

    return res.status(result.status).json({"record":result.message});
}

export const getRecords = async (req,res)=>{

    // const params = req.query;
    const { type,category} = req.query;
    // console.log(params)
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10; 
    const result = await getRecordsService(page,limit,type,category);


    console.log(result);
    // const page = parseInt(req.query.page) || 1;
    // const limit = parseInt(req.query.limit) || 10; 

    // const result = await getRecordsService(page,limit);
    if(result.status !== 200)
        return res.status(result.status).json({"message":result.message});

    return res.status(result.status).json({"records":result.message.result});
}
