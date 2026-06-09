import { useNavigate } from "react-router-dom";

export const Landing = () => {
  const navigate = useNavigate();

  return (
    <>
    <div className="container mt-5">
    <div
        className="card shadow p-4 mx-auto"
        style={{ maxWidth: "500px" }}
      >
      <div className="mobile-screen">
        <div className="w-100 text-center">
          <h1 className="fw-bold mb-3">Welcome</h1>

          <p className="text-muted mb-5">
            Join us and explore amazing features.
          </p>

          <button
            className="btn btn-primary w-100 mb-3"
            onClick={() => navigate("/signup")}
          >
            Create Account
          </button>

          <button
            className="btn btn-outline-dark w-100"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <div className="mt-4">
            <small className="text-muted">
              Already have an account?{" "}
              <span
                className="text-primary fw-bold"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/login")}
              >
                Login
              </span>
            </small>
          </div>
        </div>
      </div>
      </div>
      </div>
    </>
  );
};