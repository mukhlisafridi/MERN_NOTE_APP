import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { post } from "../../services/apiEndPoint.js";
import { toast } from "react-toastify";
const Register = () => {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({});
  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setInputs({
      ...inputs,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const request = await post("/user/register", inputs);
      const response = request.data;
      console.log(response.message);
      toast.success(response.message, { autoClose: 1500 });
      navigate("/login");
    } catch (error) {
      console.log(error.response.data.message);
      toast.error(error.response.data.message, { autoClose: 1500 });
    }
  };
  return (
    <>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6 d-flex justify-content-center">
            <div
              className="card shadow-lg rounded"
              style={{ width: "400px", height: "auto" }}
            >
              <div className="mt-3 text-center">
                <h3>Sign Up</h3>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="loginUsername" className="form-label">
                      Username
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="loginUsername"
                      placeholder="Enter username"
                      name="name"
                      value={inputs.name || ""}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="loginEmail" className="form-label">
                      Email
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="loginEmail"
                      placeholder="Enter email"
                      name="email"
                      value={inputs.email || ""}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="loginPassword" className="form-label">
                      Password
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="loginPassword"
                      placeholder="Enter password"
                      name="password"
                      value={inputs.password || ""}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="d-flex flex-column align-items-center">
                    <button
                      type="submit"
                      className="btn btn-primary mt-3 mb-2"
                      style={{ width: "300px" }}
                    >
                      Register
                    </button>
                    <p className="text-muted">
                      Already have an account?{" "}
                      <Link to="/login" className="text-muted">
                        Login
                      </Link>
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
