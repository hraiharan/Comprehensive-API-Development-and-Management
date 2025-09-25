const path=require('path')
const sqlite3=require('sqlite3')
const {open}=require('sqlite')

let db;
const dbPath=path.join(__dirname,'./model.db')

const dbConnection=async()=>{
    try{
        db=await open({
            filename:dbPath,
            driver:sqlite3.Database 
        }) 
        await db.exec('create table if not exists user(userId varchar(30) primary key,name varchar(50) not null,email varchar(50) not null unique,phoneNum varchar(15) not null,userType varchar(10) ,password varchar(20) not null)')
        return db
    }
    catch(e){
        console.log(`DB Error:${e.message}`);
        process.exit(1);
    }
}

 

const getdb=async()=>{
    if(db===undefined){
        db=await dbConnection()
    }
    return db
}
module.exports=getdb
