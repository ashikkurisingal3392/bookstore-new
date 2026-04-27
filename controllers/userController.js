//1.import model aswellas collection in mongodb
const user =require('../models/userSchema')

// import JWT token
const jwt =require('jsonwebtoken') 


//2.register for register implementation

exports.registerUser=async(req,res)=>{

    console.log("inside the register function",req.body);

    const{username,email,password}=req.body

   try{

    const existingUser = await user.findOne({email})
    if(existingUser){

        res.status(401).json({message:"User already existing.."})
    }
    else{

        const newUser = new user({username,email,password})

        await newUser.save()
        res.status(201).json({message:"User register successfully....",newUser})
    }

   }
   catch(err){
    
    res.status(500).json({message:'server error',err})
   }
    

}


//login user 

exports.loginUser=async(req,res)=>{

    const{email,password}=req.body

   try{

    console.log("inside login try");
    const existingUser = await user.findOne({email}) 
    console.log(existingUser);
    console.log(existingUser.password);
     console.log(password);
     
    if(existingUser){

        if(existingUser.password === password){

            const token = jwt.sign({useremail:existingUser.email,userid:existingUser._id},process.env.jwtKey)
            console.log(token);
            
            ///passing same name as token
             res.status(200).json({message:'Login Succesfull',existingUser,token})
        }
        else{
             res.status(401).json({message:'Passwords are not match'})
        }

       
    }
    else{

          res.status(401).json({message:"User not found ..."})
    }

   }
   catch(err){
    console.log("ERROR:", err);
    
    res.status(500).json({message:'server error',err})
   }
    

}

//google login
exports.GoogleLoginUser=async(req,res)=>{

    const{username,email,password,profile}=req.body

   try{

    const existingUser = await user.findOne({email}) 
   
    if(existingUser){
        const token = jwt.sign({useremail:existingUser.email,userid:existingUser._id},process.env.jwtKey)

             res.status(200).json({message:'Google Login Succesfull',existingUser},token)
       
    }
    else{

        const newUser = new user({username,email,password,profile})
        await newUser.save()
          res.status(201).json({message:"User saved successfully",newUser})
    }

   }
   catch(err){
    console.log("ERROR:", err);
    
    res.status(500).json({message:'server error',err})
   }
    

}

//user profile updation

exports.updateUserProfile =async(req,res)=>{

    console.log("inside userprofile updation");

   // res.send("request recieved")

    console.log(req.params);

    const{id}=req.params //id: '69d360796b30c25235ea898e'
    console.log(id);    

    const email =req.payload

    const{username,password,bio} =req.body
    const profile =req.file?req.file.filename:req.body.profile

    // const profile =req.file?req.file.filename:profile
    
    try{

        const updateProfile = await user.findByIdAndUpdate({_id:id},{username,password,bio,profile},{new:true})
         //new:true for update database immediately
         res.status(200).json({message:'user profile updation succesfully',updateProfile})
    }
    catch(err){

        res.status(500).json({message:'server error',err})

    }
    
    
    

}

//get all user 

exports.getAllUsers =async(req,res)=>{

    console.log('inside get all users ');
    try{
       //hide admin
        const users =await user.find({role:{$ne:"admin"}})
         res.status(200).json({message:" all users fetched.",users})

    }
    catch(err){

         res.status(500).json({message:"Server Error",err})


    }


}