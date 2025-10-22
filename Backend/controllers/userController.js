import userModel from "../models/userSchema.js"
import { encryptPassword ,comparePassword } from "../helper/encryptedPassword.js"
import jwt from "jsonwebtoken"
const registerController = async (req, res) => {
    try {

        const { name, email, password } = req.body
        // validation
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All Fields are required"
            })
        }
        // checking in DB
        const findUser = await userModel.findOne({ email })
        if(findUser){
            return res.status(403).json({
            success: false,
            message: "This Email already Exist "
        }) 
        }

        // hash password
        const hashPassword =await encryptPassword(password)
        // create new user
        const User = await userModel.create({
            name,
            email,
            password:hashPassword
        })
        // removal password filed when send data to frontend

        User.password = undefined
        return res.status(200).json({
            success: true,
            message: "User Created Successfully",
            User
        })
    } catch (error) {
        console.log(error);
        
 return res.status(500).json({
            success: false,
            message: "internal server error",
           
        })
    }
}


const loginController = async (req, res) => {
    try {
   const {  email, password } = req.body
        // validation
        if ( !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All Fields are required"
            })
        }
        // checking in DB
        const findUser = await userModel.findOne({ email })
        if(!findUser){
            return res.status(403).json({
            success: false,
            message: "User Not Found "
        }) 
        }

        // compare with hash password in DB
        const matchPassword = await comparePassword(password,findUser.password)
        if(!matchPassword){
            return res.status(401).json({
                success:false,
                message:"invalid email or password"
            })
        }
        const token = await jwt.sign({id:findUser._id},process.env.JWT_KEY,{expiresIn:process.env.EXP_IN})
        // removal password filed when send data to frontend
        findUser.password = undefined
        return res.cookie("token",token,{httpOnly:true,secure:false}).status(200).json({
         success:true,
         message:"login successfully",
         findUser,
          token 
        })
    }

     catch (error) {
        console.log(error);
        
     return res.status(500).json({
            success: false,
            message: "internal server error"
        })
    }
}

const logoutController = async (req, res) => {
    try {
    res.clearCookie("token",{httpOnly:true,secure:false})
    return res.status(200).json({success:true,message:"User Logout Successfully"})
    }

     catch (error) {
        console.log(error);
     return res.status(500).json({
            success: false,
            message: "internal server error"
        })
    }
}

export { registerController, loginController ,logoutController }