const dbHelper = require("./db_helper");
const exp = require("express");
const app = exp();

app.use(exp.json());
//Q.No:4.
app.get("/userDataGet", (serverRequest, serverResponse) => {
    dbHelper.query("SELECT * FROM students", (error, result) => {
        serverResponse.status(200).json({
            message: "user data get successfully",
            data: result
        });
    });
})
//Q.No:5.
app.get("/dataidSpecific/:id",(Request,Response)=>{
    const {id} = Request.params;
    const specificID = "SELECT * FROM students WHERE id=?;";
    dbHelper.query(specificID,[id],(error,result)=>{
        Response.json({
            Message:"User Data Get Successfully",
            Data:result
        });;
    });
});
//Q.No:6.
app.post("/newUserDataAdd",(serverRequest,serverResponse)=>{
    const newDataAdd="INSERT INTO students(name,age,address) VALUES(?,?,?)";
    dbHelper.query(newDataAdd,[serverRequest.body.name,serverRequest.body.age,serverRequest.body.address],(error,result)=>{ 
        if(error){
            console.log("not user added data");
        }
        else{
            serverResponse.status(201).json({
                message:"new user data added successfully",
                "name":serverRequest.body.name, 
                "age":serverRequest.body.age,
                "address":serverRequest.body.address,
            })
        }
    })
});
//Q.No:8.
app.get("/userlimitData",(serverlimitRequest,serverlimitResponse)=>{
    dbHelper.query("SELECT * FROM students ORDER BY age ASC LIMIT 3 ;",(error,result)=>{
        serverlimitResponse.json({
            Message:"User Data Get Successfully",
            Data:result
        })
    })
});

//Q.No:9.
app.get("/userlikeData",(serverlikeRequest,serverlikeResponse)=>{
    dbHelper.query("SELECT * FROM students WHERE name LIKE 'S%';",(error,result)=>{
        serverlikeResponse.json({
            Message:"User Data Get Successfully",
            Data:result
        });
    })
});
//Q.No:10.
app.get("/userCountData",(servercountRequest,servercountResponse)=>{
    dbHelper.query("SELECT COUNT(id) FROM students;",(error,result)=>{
        servercountResponse.json({
            Message:"User Data Get Successfully",
            Data:result
        });
    })
})

app.listen(3000, (error) => {
    if (error) {
        console.log("server is not response");
    }
    else {
        console.log("server is running successfully");
    }
})