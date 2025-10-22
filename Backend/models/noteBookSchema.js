import mongoose from "mongoose"

const noteBookSchema = new mongoose.Schema({
    title:{
        type:String
    },
    userId:{
        type:String
    }
},{
    timestamps:true
})

export default mongoose.model("noteModel",noteBookSchema)