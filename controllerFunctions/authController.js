const authModel=require('../model/authModel')
const bcrypt=require('bcrypt') 
const uuid=require('short-uuid')
const jwt=require('jsonwebtoken')
const {promisify} =require('util')
const dontenv=require('dotenv')



dontenv.config()
const {secret_Key}=process.env
 

const loginjwt=promisify(jwt.sign)


  
const login=async(req,res)=>{
    const {email,password}=req.body
    const userExits=await authModel.getByEmail(email);
    if(userExits){
        try{ 
            const checkPass=await bcrypt.compare(password,userExits.password)
            if(checkPass){
                const playLoad={email}
                const jwtToken=await loginjwt(playLoad,secret_Key)
                res.cookie("authToken",jwtToken,{maxage:100000 })
                res.send("login success fully")
        }
        else{
            res.status(401).json({message:"User or Password is invalid"})
        }}
        catch(e){
            res.status(401).send(e.message)
        }}
        else{
            res.status(401).send("User or Password is invalid")
        }
    }

const register=async(req,res)=>{
        try{
            const {name,email,phoneNum,password}=req.body 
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
            
        
            const user='admin'
            const userId=uuid.generate()
            const hashedPass=await bcrypt.hash(password,10);
            const userExits=await authModel.getByEmail(email)
            if(userExits){
                res.status(500).send("user all ready exits")
            }
            else{
                const data=await authModel.createAdmin(userId,name,email,phoneNum,hashedPass,user)
                res.send("user created")
            }
            }
        catch(e){
        res.status(500).send(e.message)
        }
    }


const logout=async(req,res)=>{
    res.clearCookie("authToken")
    res.send("Loged out Successfully")

}


module.exports={login,logout,register}