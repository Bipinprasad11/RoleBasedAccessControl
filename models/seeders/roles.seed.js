const Role= require("../roles");

const seedRoles = async ()=>{
    try{
        await Role.bulkCreate([
            {name:"Admin"},
            {name:"Principle"},
            {name:"Teacher"},
            {name:"user"},
        ],
    {
        ignoreDuplicates:true,
    });

    console.log("Seeded Successfully!");

    } catch (error){
        console.error("Error seeding roles:", error);
    };
}

module.exports=seedRoles;