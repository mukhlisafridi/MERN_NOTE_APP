import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { post } from "../../services/apiEndPoint.js";
import { toast } from "react-toastify";

const Login = () => {
  const [inputs, setInputs] = useState({});
  const navigate = useNavigate();
  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const request = await post("/user/login", inputs);
      const response = request.data;
      console.log(response.message);
      toast.success(response.message, { autoClose: 1500 });
      navigate("/");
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
                <h3>Login</h3>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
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
                      Login
                    </button>
                    <p className="text-muted">
                      Don't have an account?{" "}
                      <Link to="/register" className="text-muted">
                        register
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

export default Login;
