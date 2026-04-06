import db from "../database/db.js"

export const dashboardService = async ()=>{

    let response ={};

    const [totalExpense]= await db.query("select sum(amount) as totalExpense from financialRecords where type = ?",["EXPENSE"]);
    const [totalIncome] = await db.query("select sum(amount) as totalIncome from financialRecords where type = ?",["INCOME"]);

    const [categoryWiseExpenses] = await db.query("select category,sum(amount) as expenses from financialRecords where type = ? group by category ",["EXPENSE"])
    const [monthWiseSummary] = await db.query("SELECT DATE_FORMAT(`createdDate`, '%Y-%m') AS month,SUM(CASE WHEN type = 'INCOME' THEN amount ELSE 0 END) AS total_income,SUM(CASE WHEN type = 'EXPENSE' THEN amount ELSE 0 END) AS total_expense FROM financialRecords GROUP BY month ORDER BY month")
    


    response.totalExpense = totalExpense[0].totalExpense;
    response.totalIncome = totalIncome[0].totalIncome;
    response.netBalance = response.totalIncome - response.totalExpense;
    response.categoryWiseExpenses = categoryWiseExpenses;
    response.monthWiseSummary = monthWiseSummary;


    console.log(response.totalExpense);

    return {"status":200,"message":response}
}