//1.import express
const express =require('express')

//4.import usercontroller

//import JWT middleware
const jwtMiddleware =require('../middlewares/JwtMiddleware')
const adminMiddleware =require('../middlewares/adminMiddleware')

const multerMiddlewares =require('../middlewares/multerMiddleware')

const bookController=require('../controllers/bookController')

//2.route define
const bookRoute=express.Router()

//route 

bookRoute.post('/api/addbook',jwtMiddleware,multerMiddlewares.array('uploadedImages',3),bookController.addBooks)

//view books

bookRoute.get('/api/viewbooks',jwtMiddleware,bookController.viewBooks)

//view Home books

bookRoute.get('/api/viewlandingbooks',bookController.viewLandingBooks)

//get a  book

bookRoute.get('/api/getABook/:id',jwtMiddleware,bookController.getABook)

//Get all books : admin side
bookRoute.get('/api/getAllBooks',adminMiddleware,bookController.getAllBooks)

//delete  a  book :admin side

bookRoute.delete('/api/deleteABook/:id',adminMiddleware,bookController.deleteABook)

//aprrove a  book

bookRoute.put('/api/approveABook/:id',adminMiddleware,bookController.approveBook)


//reject a  book :admin side

bookRoute.put('/api/rejectABook/:id',adminMiddleware,bookController.rejectBook)

//make payment:user
bookRoute.put('/api/makepayment',jwtMiddleware,bookController.makePayment)

//3.export route
module.exports=bookRoute;
