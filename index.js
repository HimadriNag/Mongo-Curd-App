const express=require('express')
const {dbConnection}=require('./dbConnection');
const { ObjectId } = require('mongodb');

let app=express();

app.use(express.json())
app.get("/student-read",async(req,res)=>{
     let myDB=await dbConnection()
     let studentCollection=myDB.collection("student-himadri")
     let data=await studentCollection.find().toArray();
     let resObj={
        status:1,
        msg:"Student List",
        data
     }


    res.send(resObj)
})
app.post("/student-insert",async(req,res)=>{
    let myDB=await dbConnection()
    let studentCollection=myDB.collection("student-himadri")
    let{sName,sEmail}=req.body
    let obj={sName,sEmail}
    console.log(obj)
    let insertRes=await studentCollection.insertOne(obj)
    let resObj={
        status:1,
        msg:"Data Insert",
        insertRes
    }
    res.send(resObj)
})
app.delete("/student-delete/:id",async(req,res)=>{
    let {id}=req.params; // { id: '3' }
    let myDB=await dbConnection()
    let studentCollection=myDB.collection("student-himadri")
    let delRes=await studentCollection.deleteOne({_id:new ObjectId(id)})
     let resObj={
        status:1,
        msg:"Data Delete",
        delRes
    }
    
    res.send(resObj)
})

app.listen("3000")