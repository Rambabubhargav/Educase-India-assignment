import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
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

  const handleSignup = () => {
    if (
      !form.name ||
      !form.email ||
      !form.password
    ) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify(form)
    );

    alert("Account Created Successfully");

    navigate("/login");
  };

  return (
    <>
      <div className="mobile-screen">
        <div className="w-100">
          <h2 className="text-center fw-bold mb-4">
            Create Account
          </h2>

          <div className="mb-3">
            <label className="form-label">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter Name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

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
            className="btn btn-success w-100 mb-3"
            onClick={handleSignup}
          >
            Sign Up
          </button>

          <p className="text-center">
            Already have an account?{" "}
            <span
              className="text-primary fw-bold"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/login")}
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </>
  );
};