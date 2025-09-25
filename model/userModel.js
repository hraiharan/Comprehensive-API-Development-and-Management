const getdb=require('../db/db.js');
const uuid=require('short-uuid');


const userModel={
    getAllUser:async()=>{
        try{ 
            const db=await getdb(); 
        let sqlQuery='select userId,name,email,phoneNum from user WHERE userType=?';
        return await db.all(sqlQuery,"user")
        }
        catch(e){
        throw new Error(e.message);
        }
    },
    
    postNewUser:async(Name,Email,PhoneNum,password)=>{
        try{
            const db= await getdb()
            const userId=uuid.generate()
            const userType="user" 
            const sqlQuery=`insert into user(userId,name,email,phoneNum,userType,password) values(?,?,?,?,?,?)`
            const data=await db.run(sqlQuery,[userId,Name,Email,PhoneNum,userType,password])
             
            return data
        }
        catch(e){
            console.log("Error: ",e.message);
            throw new Error(e.message);
             
        }
    
    },
    getUserById:async(userId)=>{
        try{ 
            const db=await getdb();
            const userType="user";
            const sqlQuery=`select userId,name,email,phoneNum from user where userId=? and userType=?`
            const data=await db.get(sqlQuery,[userId,userType]);
            return data

        }
        catch(e){
            throw new Error(e.message);
        }
    },
    deleteByUserId:async(userId)=>{
        try{
            const db=await getdb();
            const userType="user";
            const sqlQuery=`delete from user where userId=? and userType=?`
            const data=await db.run(sqlQuery,[userId,userType])
            return data
        }
        catch{
            throw new Error(e.message);
        }
    },
    updateById:async(userId,Name,Email,PhoneNum)=>{
        try{
            const db=await getdb();
            const userType="user";
            const sqlQuery=`update user set name=?,email=?,phoneNum=? where userId=? and userType=?`
            const data=await db.run(sqlQuery,[Name,Email,PhoneNum,userId,userType])
            return data
        }
        catch(e){
            throw new Error(e.message);
        }
    }
        

}
module.exports=userModel