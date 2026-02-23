const findUserById= async (req,res)=>{
    try{
        console.log(req);
        const {id}=req.params;
        console.log(id);
        res.status(200).json({id});
    }catch(error){
        console.error(error);
    }
}

module.exports=findUserById;