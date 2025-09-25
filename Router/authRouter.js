const express=require('express')
const {login,logout,register}=require('../controllerFunctions/authController')
const authRouter=express.Router()



authRouter.post('/login',login)
authRouter.post('/register',register)
authRouter.post('/logout',logout)


module.exports=authRouter