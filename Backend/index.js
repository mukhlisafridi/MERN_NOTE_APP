import express from "express"
import dotenv from "dotenv"
import morgan from "morgan"
import { connectDB } from "./utils/db.js"
import cookieParser from "cookie-parser"
import cors from "cors"
const app = express()
// middleware
app.use(morgan("dev"))
app.use(express.json());
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
dotenv.config()
const PORT = process.env.PORT || 8080
//routes
import userRoute from "./routes/userRoutes.js"
import noteRoute from "./routes/noteRoutes.js"
app.use("/user",userRoute)
app.use("/notes",noteRoute)
// db connection
connectDB()
app.listen(PORT,()=>{
    console.log(`port is running on ${PORT}`);
    
})