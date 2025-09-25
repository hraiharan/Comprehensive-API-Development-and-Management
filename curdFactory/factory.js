const getAllFactory=(Model)=>{
    return async(req,res)=>{ 
        try{
            const data=await Model.getAllUser()
            res.send(data)
        }
        catch(e){
            res.status(500).send(e.message);
        }
}
}


const getIdByFactory=(Model)=>{
    return async(req,res)=>{
        try{ 
            const {userId}=req.params;
            const data=await Model.getUserById(userId);
            if(!data){
                res.status(404).send("No user with the userId found");
            }
            res.send(data)
        }
        catch(e){
            res.status(500).send(e.message);
        }

       
}
}

const createFactory=(Model)=>{

    return async(req,res)=>{
        
        try{ 
            const {name,email,phoneNum,password}=req.body;
            const CheckName=/^[a-zA-Z]{4,9}$/;
            const checkEmail=/^[a-zA-Z0-9._%+-]+@gmail\.com$/;
            const checkPhoneNum=/^[6-9]\d{9}$/
            if(!CheckName.test(name)){
                throw new Error("Invalid userName")
            
            }
            if(!checkEmail.test(email)){
                throw new Error("Invalid Email") 
            }
            if(!checkPhoneNum.test(phoneNum)){
                throw new Error("Invalid Phone Number") 
            }
            
            await Model.postNewUser(name,email,phoneNum,password);  
            res.send("User created successfully") 
             
        }
        catch(e){
            res.status(500).send(e.message);
        }
    
    }
}

const deleteByIdFactory=(Model)=>{
    return async(req,res)=>{
        

        try{ 
            const {userId}=req.params
            const data =await Model.deleteByUserId(userId);
            if(data.changes===1){
                res.send("User deleted successfully")
            }
            res.status(404).send("No user with the userId found");    
        }
        catch(e){
            res.status(500).send(e.message);
        }
}
}

const updateByIdFactory=(Model)=>{

    return async(req,res)=>{

        try{ 

            const {userId}=req.params;
            const getdata=await Model.getUserById(userId);
            if(!getdata){
                res.status(404).send("No user with the userId found");
            }
            const {name,email,phoneNum}=req.body;

            const CheckName=/^[a-zA-Z]{4,9}$/;
            const checkEmail=/^[a-zA-Z0-9._%+-]+@gmail\.com$/;
            const checkPhoneNum=/^[6-9]\d{9}$/
            if(!CheckName.test(name)){
                throw new Error("Invalid userName")
            
            }
            if(!checkEmail.test(email)){
                throw new Error("Invalid Email") 
            }
            if(!checkPhoneNum.test(phoneNum)){
                throw new Error("Invalid  Phone Number") 
            }

            const data=await Model.updateById(userId,name,email,phoneNum)
            if(data.changes===1){
            res.send("User updated successfully")
        }    
        }
        catch(e){
            res.status(500).send(e.message);
        }
}
}
module.exports={getAllFactory,
    getIdByFactory,
    createFactory,
    deleteByIdFactory,
    updateByIdFactory}