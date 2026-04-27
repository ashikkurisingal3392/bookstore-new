//1.import express
const express =require('express')

//import multer and jwt 
const jwtMiddleware =require('../middlewares/JwtMiddleware')
const adminMiddleware =require('../middlewares/adminMiddleware')

const multerMiddlewares =require('../middlewares/multerMiddleware')
 
//4.import usercontroller

const userController=require('../controllers/userController')


//2.route define
const userRoute=express.Router()

//registerAPI- endpoint define

userRoute.post('/api/register',userController.registerUser)

//loginAPI- endpoint define

userRoute.post('/api/login',userController.loginUser)


//GoogleloginAPI- endpoint define

userRoute.post('/api/googleLogin',userController.GoogleLoginUser)

//check type of function or object
// console.log("jwtMiddleware:", typeof jwtMiddleware);
// console.log("multerMiddlewares:", typeof multerMiddlewares);
// console.log("updateUserProfile:", typeof userController.updateUserProfile);

//User Profile Updation - endpoints define

userRoute.put('/api/updateprofile/:id',jwtMiddleware,multerMiddlewares.single('profile'),userController.updateUserProfile)


//get all user

userRoute.get('/api/getAllUsers',adminMiddleware,userController.getAllUsers)

//3.export route
module.exports=userRoute;

