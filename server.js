import express from "express";
import {sum} from "./sum.js"
const app=express()
const port=8000;

app.listen(port,()=>{console.log(`server is listening on port ${port}`)})

app.get("/home",(req,res)=>{
    res.json({"message":"hello world"});
})

app.get("/sum/:a/:b",(req,res)=>{
    const {a,b}=req.params;
    res.json({ans:sum(parseInt(a),parseInt(b))})
})