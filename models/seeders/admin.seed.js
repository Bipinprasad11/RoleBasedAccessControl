const User=require("../user");
const bcrypt= require("bcrypt");

const seedAdmin=async ()=>{
    try{
        const hashedPassword=await bcrypt.hash("admin123",10);
        await User.create({
            name: "Admin",
            email: "admin123@gmail.com",
            password: hashedPassword,
            roleId: 1,
        });

        console.log("Admin craeted successfully!");
    }catch(error){
        console.error("Error Creating Admin", error);
    };
};

module.exports=seedAdmin;