import { IoMdPersonAdd } from "react-icons/io";
import { FaRegUser, FaRegChartBar, FaCog } from "react-icons/fa";


const SideBar = () => {
  return (
    <>
    
      <div className="p-3 border-end" style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
        <h1 className="mb-4 text-primary">LOGO</h1>

        <div className="d-flex align-items-center gap-2 mb-3">
          <h5 className="fs-4 mb-0" style={{cursor:"pointer"}}
          data-bs-toggle="modal" data-bs-target="#exampleModal"><IoMdPersonAdd /></h5>
          <h6 className="mb-0">Add Note</h6>
        </div>

        <div className="d-flex align-items-center gap-2 mb-3">
          <h5 className="fs-4 mb-0"style={{cursor:"pointer"}}><FaRegUser /></h5>
          <h6 className="mb-0">Users</h6>
        </div>

        <div className="d-flex align-items-center gap-2 mb-3">
          <h5 className="fs-4 mb-0"style={{cursor:"pointer"}}><FaRegChartBar /></h5>
          <h6 className="mb-0">Dashboard</h6>
        </div>

        <div className="d-flex align-items-center gap-2 mb-3">
          <h5 className="fs-4 mb-0"style={{cursor:"pointer"}}><FaCog /></h5>
          <h6 className="mb-0">Settings</h6>
        </div>
      </div>
    </>
  );
};

export default SideBar;
