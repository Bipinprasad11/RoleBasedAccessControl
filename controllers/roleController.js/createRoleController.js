const Role=require("../../models/roles");

exports.createRole = async (req, res)=>{
    try{
        const {name}=req.body;

        if (!name){
            return res.status(400).json({massage:"Role name is Required!"})
        }

        const existingRole= await Role.findOne({where:{
            name
        }});

        if(existingRole){
            return res.status(400).json({message: "Role Already Exits!"});
        }

        const role=await Role.create({name});
        return res.status(201).json({message : "Role created Successfully!",role});

    } catch (error){
        console.error(error);
        return res.status(500).json({message : "Internal server Error!"});
    }
};

