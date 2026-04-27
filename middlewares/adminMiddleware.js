const jwt=require('jsonwebtoken')

const adminMiddleware=async(req,res,next)=>{

    console.log("inside admin jwt");

    try{

        const token=req.headers.authorization.slice(7)
        console.log(token);
        console.log(process.env.jwtKey);
        
       jwtVerification =jwt.verify(token,process.env.jwtKey)
       console.log(jwtVerification);
       req.payload=jwtVerification.useremail
       if(jwtVerification.useremail =='admin@gmail.com'){
          next()

       }
       else{
         res.status(401).json('unauthorization user...')

       }

    }
    catch(err){

        res.status(401).json('Authorization error')

    }
}

module.exports=adminMiddleware