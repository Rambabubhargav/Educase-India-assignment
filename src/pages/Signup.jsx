import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullname: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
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
      !form.fullname ||
      !form.phone ||
      !form.email ||
      !form.password ||
      !form.company
    ) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem("user", JSON.stringify(form));

    alert("Account Created Successfully");

    navigate("/login");
  };

  return (
    <>
      <div className="container mt-5">
        <div
          className="card shadow p-4 mx-auto"
          style={{ maxWidth: "450px" }}
        >
          <h2 className="text-center fw-bold mb-4">
            Create your PopX account
          </h2>

          {/* Full Name */}
          <input
            type="text"
            name="fullname"
            className="form-control mb-3"
            placeholder="Full Name*"
            value={form.fullname}
            onChange={handleChange}
          />

          {/* Phone */}
          <input
            type="text"
            name="phone"
            className="form-control mb-3"
            placeholder="Phone Number*"
            value={form.phone}
            onChange={handleChange}
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            className="form-control mb-3"
            placeholder="Email Address*"
            value={form.email}
            onChange={handleChange}
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            className="form-control mb-3"
            placeholder="Password*"
            value={form.password}
            onChange={handleChange}
          />

          {/* Company */}
          <input
            type="text"
            name="company"
            className="form-control mb-3"
            placeholder="Company Name"
            value={form.company}
            onChange={handleChange}
          />

          {/* Agency */}
          <div className="mb-3">
            <label className="fw-bold">
              Are you an Agency? *
            </label>
            <div className="mt-2">
              <input
                type="radio"
                name="agency"
                value="Yes"
                checked={form.agency === "Yes"}
                onChange={handleChange}
              />{" "}
              Yes

              <input
                type="radio"
                name="agency"
                value="No"
                className="ms-3"
                checked={form.agency === "No"}
                onChange={handleChange}
              />{" "}
              No
            </div>
          </div>

          <button
            className="btn btn-success w-100"
            onClick={handleSignup}
          >
            Create Account
          </button>

          <p className="text-center mt-3">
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