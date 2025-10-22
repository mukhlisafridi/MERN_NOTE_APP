import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import NotesCard from "../components/NotesCard";
import SideBar from "../components/SideBar";
import {del, get,put} from "../../services/apiEndPoint.js"
import {post} from "../../services/apiEndPoint.js"
import NoteModal from "../components/NoteModal.jsx"
import {toast} from "react-toastify"
import UpdateModal from "../components/UpdateModal.jsx";
import DeleteModal from "../components/DeleteModal.jsx";
const Home = () => {
  const[notes,setNotes]=useState([]) 
  const[title,setTitle]=useState("")
  const[reloadPage,setReloadPage]=useState(false)
  const[updateNotes,setUpdateNotes] =useState("")
  const[noteId,setNoteId]=useState("")
  useEffect(()=>{
  const getNotes=async()=>{
      try {
      const request = await get("/notes/getAll/note")
      console.log(request.data.findNote);
      setNotes(request.data.findNote)
    } catch (error) {
      console.log(error);
      
    }
  }
  getNotes()
  },[reloadPage])

    // Function to format the date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  const createNotesHandler=async()=>{
    try {
      const request =await post("/notes/create/note",{title})
      console.log(request.data.message);
      toast.success(request.data.message,{autoClose:1500})
      setReloadPage((pre)=>!pre)
    } catch (error) {
      console.log(error);
      toast.error(error.request.data.message,{autoClose:1500})
      
    }
  }
 
  const updateNotesHandler=async()=>{
     try {
      const request = await put(`/notes/update/note/${noteId}`,{title:updateNotes})
      const response = request.data
      console.log(response);
      toast.success(response.message,{autoClose:1500})
       setReloadPage((pre)=>!pre)
 
    } catch (error) {
      console.log(error);
       toast.error(error.request.data.message,{autoClose:1500})

    }
  }

const handlerDelete=async()=>{
  try {
const request = await del(`/notes/delete/note/${noteId}`)
const response = request.data
     toast.success(response.message,{autoClose:1500})
     setReloadPage((pre)=>!pre)
 

  } catch (error) {
    toast.error(error.request.data.message,{autoClose:1500})

  }
}

  return (
    <>
        <NoteModal heading={"Create Notes"} value={title}
          handleChangeTitle={(e)=>setTitle(e.target.value)} 
          createNotesHandler={createNotesHandler}/>

          <UpdateModal heading={"Update Notes"} value={updateNotes}
          handleChangeTitle={(e)=>setUpdateNotes(e.target.value)}
          updateNotesHandler={updateNotesHandler}/>
          <DeleteModal handlerDelete={handlerDelete}/>
      <div className="container">
        <div className="row">
          <div className="col-lg-2 col-md-2 d-none d-md-block min-vh-100 ">
            <SideBar />
          </div>
          <div className="col-lg-10 col-md-10 mt-2 ">
            <Navbar />
            <div className="mt-3 mx-3">
              <h1 className="fs-2">Registered Notes</h1>
            </div>
            <div className="row mt-3 mx-2 ">
              {
                notes.map((element,index)=>{
                  return(
             <div className="col-lg-4 col-md-4 mb-3  " key={index +1}>
               <NotesCard 
                title={element.title} 
                date={formatDate(element.createdAt)}
                handleUpdate={()=>setNoteId(element._id)}/>
              </div>
                  )
                })
              }
             </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
