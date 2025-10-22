import bcrypt from "bcrypt"

export const encryptPassword = async(userPassword)=>{
 return await bcrypt.hash(userPassword,10)
  
}

export const comparePassword=async(userPassword,hashedPassword)=>{
 return await bcrypt.compare(userPassword,hashedPassword)
}



