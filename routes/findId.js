const findUserById = require("../controllers/abc");

const express=require("express");
const app=express();

app.post("/findId/:id", findUserById);

module.exports=app;