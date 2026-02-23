const User=require("../models/user");
const bcrypt=require("bcrypt");
const {generateAccessToken}= require("../utilities/token.utils");

exports.register=async(req, res)=>{
    try{
        const{name,email,password}= req.body;
        const alreadyExist= await User.findOne({where:{email}});
        if(alreadyExist){
            return res.status(400).json({
                message : "Email Already Exists!",
            })
        }

        const user= await User.create({
            name,
            email,
            password,
            roleId: 4,
        });

        const token=generateAccessToken(user);

        res.status(201).json({message:"USer Register Successfully"}, token);
    } catch(error){
        res.status(500).json({error : error.message})
    }
};

exports.login=async(req,res)=>{
    try{
        const {email, password}=req.body;
        const user= await User.findOne({where:{email}});
        if (!user){
            return res.status(400).json({message : "Invaild credentials!"})
        }

        const token=generateAccessToken(user);
        
        res.status(200).json({
            message : "Login Successfull",
            token,
        });
    }   catch (error){
        res.status(500).json({error : error.message});
    } 
};