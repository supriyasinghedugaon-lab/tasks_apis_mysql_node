const mysqlDB=require("mysql2");
const dbConnection=mysqlDB.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"student_db"
});

dbConnection.connect((error)=>{
    if(error){
        console.log("database not connected");
        
    }
    else{
        console.log("database connected successfully");
        
    }
})
module.exports=dbConnection;