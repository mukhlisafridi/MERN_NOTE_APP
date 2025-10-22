import React from "react";
import { FaRegEdit } from "react-icons/fa";
import { AiOutlineDelete } from "react-icons/ai";
const NotesCard = ({title,date,handleUpdate}) => {
  return (
    <>
      <div className="card" style={{ width: "18rem",backgroundColor: "#f8f9fa"}}>
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <div className="d-flex gap-2 align-items-center mt-5">
            <div className=" text-body-secondary">
              {date}
            </div>
            <button className="btn btn-primary  btn-sm" data-bs-toggle="modal" data-bs-target="#updateModal"
            onClick={handleUpdate}>
              Edit
              <span className="m-1">
                <FaRegEdit />
              </span>
            </button>
            <button className="btn btn-danger btn-sm" data-bs-toggle="modal" data-bs-target="#deleteModal"
            onClick={handleUpdate}>
              Delete
              <span className="m-1">
                <AiOutlineDelete />
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotesCard;
