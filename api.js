const express=require('express')   
const userRouter=require('./Router/userRouter.js')
const authRouter=require('./Router/authRouter.js')
const cookieParser=require('cookie-parser')

const app=express();
app.use(express.json()) 
app.use(cookieParser())


app.use('/users',userRouter)
app.use('/',authRouter)


app.listen(3000,async  () => { 
  console.log('Server Running at http://localhost:3000/')
})


