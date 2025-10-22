import jwt from "jsonwebtoken";
import userModel from "../models/userSchema.js"
const tokenVerification=async(req,res,next)=>{
    try {
        const token = req.cookies.token
        if(!token){
            return res.status(401).json({
                success:false,
                message:"unAuthorized User"
            })
        }
        const decoded = await jwt.verify(token,process.env.JWT_KEY)
        const user = await userModel.findById(decoded.id)
        if(!user){
            return res.status(404).json({success:false,message:"user not found"})
        }
        req.userId = user._id
        next()
    } catch (error) {
        console.log(error);
        return res.status(500).json({
        success:false,
        message:"internal server error"
    })
    }
}



export {tokenVerification}