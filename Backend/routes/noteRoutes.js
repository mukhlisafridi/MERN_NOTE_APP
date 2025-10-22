import Router from "express"
import { createNote,updateNote,deleteNote, getNotes } from "../controllers/noteController.js"
import { tokenVerification } from "../middleware/verification.js"

const router = Router()

router.post("/create/note",tokenVerification,createNote)
router.put("/update/note/:id",tokenVerification,updateNote)
router.delete("/delete/note/:id",tokenVerification,deleteNote)
router.get("/getAll/note",tokenVerification,getNotes)
export default router