import noteModel from "../models/noteBookSchema.js";
const createNote = async (req, res) => {
  try {
    // user ID
    const userId = req.userId;
    const { title } = req.body;
    if (!title) {
      return res
        .status(400)
        .json({ success: false, message: "title is required" });
    }
    const createNotes = await noteModel.create({
      title,
      userId,
    });
    return res.status(200).json({
      success: true,
      message: "notes created successfully",
      createNotes
    });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ success: false, message: "internal server error" });
  }
};

const updateNote = async (req, res) => {
  try {
    const userId = req.userId;
    const NoteId = req.params.id;
    const {title} = req.body
    const findNote = await noteModel.findOne({ _id: NoteId });
// console.log(findNote);

    if (!findNote) {
      return res
        .status(404)
        .json({ success: false, message: "notes not found" });
    }
    const NotesUserId = findNote.userId;
    console.log(NotesUserId);
    
    if (userId.toString() !== NotesUserId) {
      return res
        .status(401)
        .json({ success: false, message: "unAuthrized user" });
    }
    const updateNote = await noteModel.findByIdAndUpdate({ _id: NoteId },{title},{new:true})
    return res
    .status(200).json({success:true,message:"Notes Updates Successfully",updateNote});

  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ success: false, message: "internal server error" });
  }
};

const deleteNote=async(req,res)=>{
  try {
     const userId = req.userId;
    const NoteId = req.params.id;
    const findNote = await noteModel.findOne({ _id: NoteId });

    if (!findNote) {
      return res
        .status(404)
        .json({ success: false, message: "notes not found" });
    }
    const NotesUserId = findNote.userId;    
    if (userId.toString() !== NotesUserId) {
      return res
        .status(401)
        .json({ success: false, message: "unAuthrized user" });
    }
    const DeleteNotes = await noteModel.findByIdAndDelete(NoteId)
    return res
    .status(200).json({success:true,message:"Notes Deleted Successfully",DeleteNotes});

  } catch (error) {
 console.log(error);
    return res
      .status(500)
      .json({ success: false, message: "internal server error" });
  }
}

const getNotes=async(req,res)=>{
  try {
   const userId = req.userId
    const findNote = await noteModel.find({userId})
    if(!findNote){
      return res.status(404).json({
        success:false,message:"Notes not found"
      })
    }
    return res.status(200).json({
      success:true,
      message:"Notes Found Successfully ",
      findNote
    })
     
    
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ success: false, message: "internal server error" });
  }
}
export { createNote, updateNote ,deleteNote,getNotes };
