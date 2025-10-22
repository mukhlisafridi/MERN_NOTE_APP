import React from 'react'

const DeleteModal = ({handlerDelete}) => {
  return (
    <>
      
{/* <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
  Launch demo modal
</button> */}


<div className="modal fade" id="deleteModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-header">
        <h1 className="modal-title fs-5" id="exampleModalLabel">Delete</h1>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div className="modal-body">
        <p className='text-warning bold'>Are you sure want to delete notes ?</p>
     
      </div>
      <div className="modal-footer" >
        <button type="button" className="btn btn-primary"  data-bs-dismiss="modal" value="Delete">Cancel</button>
        <button type="button" className="btn btn-danger" value="Delete" onClick={handlerDelete}>Delete</button>
      </div>
    </div>
  </div>
</div>
    </>
  )
}

export default DeleteModal
