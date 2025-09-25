const {getAllUserController,
    getUserByIdController,
    createUserController,
    deleteByUserIdController,
    updateByIdController
}=require('../controllerFunctions/userController.js')
const express=require('express')
const {promisify}=require('util')
const jwt=require('jsonwebtoken')
const dotenv=require('dotenv');


dotenv.config()
const {secret_Key}=process.env 

const userRouter=express.Router()

const verifyjwt=promisify(jwt.verify)


getValidUser=(req,res,next)=>{
    try{
        const jwtToken=req.cookies.authToken;
        if(jwtToken){
            const sk=`${secret_Key}`
            const verifyToken=verifyjwt(jwtToken,sk);
            
            if(verifyToken){ 
                next()
            }
            else{
                res.status(500).send("Token is InValid")
            }
        }
        else{
            res.status(500).send("Please Login")
        }
    }
    catch(e){
        console.log(e.message)
    }
     
}

userRouter.get('/',getValidUser,getAllUserController)
userRouter.get('/:userId',getValidUser,getUserByIdController)
userRouter.post('/',getValidUser,createUserController)
userRouter.delete('/:userId',getValidUser,deleteByUserIdController)
userRouter.put('/:userId',getValidUser,updateByIdController)



module.exports=userRouter