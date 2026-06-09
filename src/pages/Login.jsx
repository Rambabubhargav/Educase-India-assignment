import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (
      user &&
      user.email === form.email &&
      user.password === form.password
    ) {
      navigate("/profile");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <>
    <div className="container mt-5">
    <div
        className="card shadow p-4 mx-auto"
        style={{ maxWidth: "500px" }}
      >
      <div className="mobile-screen">
        <div className="w-100">
          <h2 className="text-center fw-bold mb-4">
            Login
          </h2>

          <div className="mb-3">
            <label className="form-label">
              Email
            </label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter Email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-4">
            <label className="form-label">
              Password
            </label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter Password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <button
            className="btn btn-primary w-100 mb-3"
            onClick={handleLogin}
          >
            Login
          </button>

          <p className="text-center">
            Don't have an account?{" "}
            <span
              className="text-primary fw-bold"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </span>
          </p>
        </div>
      </div>
      </div>
      </div>
    </>
  );
};