//for env connection string
require('dotenv').config()
//1.import express
 const express= require('express')

 require('./config/db')

 //import router and cors
 const cors=require('cors')
 const userRoute=require('./router/userRoute')
 const bookRoute =require('./router/BookRoute')

 //2.create application
 const BookServer = express()

 //connect from front to backend,,
 BookServer.use(cors())
 BookServer.use(express.json())//parse json to js
 BookServer.use(userRoute) //route
 BookServer.use(bookRoute)
 //for file uploads
 BookServer.use('/uploads',express.static('./uploads'))


 //3.define port
 const PORT ='3000' || process.env.PORT
//5.
 BookServer.get('/',(req,res)=>{

    res.send('welcome to bookstore')

 })
  BookServer.get('/home',(req,res)=>{

    res.send('Home page')

 })
//4.app listen
 BookServer.listen(PORT,()=>{

    console.log("Bookserver running on the port ",PORT);
    
 })