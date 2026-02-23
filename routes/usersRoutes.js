const express=require("express");
const router=express();
const userController=require("../controllers/usersController");

router.get("/users",userController.users);

module.exports=router;