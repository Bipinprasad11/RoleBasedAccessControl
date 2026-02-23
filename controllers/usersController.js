const { User, Role } = require("../models/index");

exports.users = async (req,res)=>{
    try{
        const users=await User.findAll({
            attributes:['id', 'name', 'email'],
            include:{
                model:Role,
                attributes:['name'],
            },
        });

        res.json(users);

    } catch(error){
        console.error(error);
        res.status(500).json({message :"Server Error"});
    }
};