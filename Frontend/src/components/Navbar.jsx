import React from 'react'
import { post } from '../../services/apiEndPoint'
import {toast} from "react-toastify"
import { useNavigate} from "react-router-dom"
const Navbar = () => {
  const navigate = useNavigate()
  const handlerLogout=async()=>{
    try {
      const request = await post("/user/logout")
      const response = request.data
      toast.success(response.message,{autoClose:1500})
      navigate("/login")
    } catch (error) {
      toast.error(error.response.data.message,{autoClose:1500})
      console.log(error);
      
    }
  }
  return (
    <>
      <nav className="container p-3 navbar " >
      <input type="text" name="" id="" placeholder='Search' className='serch_Input' />
      <button className="btn btn-dark text-white" 
      onClick={handlerLogout}>Logout</button>
      </nav>
    </>
  )
}

export default Navbar
