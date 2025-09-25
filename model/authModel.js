const getdb=require('../db/db')


const authModel={
    getByEmail:async(email)=>{
        const db=await getdb();
        const sqlQuery='select email ,password from user where email=? and userType="admin"'
        const data=await db.get(sqlQuery,email)
        return data
    },

    createAdmin:async(userId,name,email,phoneNum,hashedPass,userType)=>{
        const db=await getdb();
        const sqlQuery=`insert into user(userId,name,email,phoneNum,password,userType) values(?,?,?,?,?,?)`
        const data=await db.run(sqlQuery,[userId,name,email,phoneNum,hashedPass,userType])
    }
}

module.exports=authModel