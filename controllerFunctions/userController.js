const {getAllFactory,getIdByFactory,createFactory,deleteByIdFactory,updateByIdFactory} =require('../curdFactory/factory')
const userModel=require('../model/userModel')



const getAllUserController=getAllFactory(userModel)
const getUserByIdController=getIdByFactory(userModel)
const createUserController=createFactory(userModel)
const deleteByUserIdController=deleteByIdFactory(userModel)
const updateByIdController=updateByIdFactory(userModel)


module.exports={getAllUserController,
    getUserByIdController,
    createUserController,
    deleteByUserIdController,
    updateByIdController
}