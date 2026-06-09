import { useNavigate } from "react-router-dom";

export const Profile = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    // localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <div className="container mt-5">
        <div
          className="card shadow p-4 mx-auto"
          style={{ maxWidth: "450px" }}
        >
          <h3 className="fw-bold mb-4">Account Settings</h3>

          <div className="d-flex align-items-center mb-4">
            <img
              src="https://i.pravatar.cc/150?img=12"
              alt="Profile"
              className="rounded-circle me-3"
              width="60"
              height="60"
            />

            <div>
              <h5 className="mb-0">{user?.fullname}</h5>
              <small className="text-muted">
                {user?.email}
              </small>
            </div>
          </div>

          <hr />

          {/* Details */}
          <p className="mb-1">
            <strong>Phone:</strong> {user?.phone}
          </p>

          <p className="mb-1">
            <strong>Email:</strong> {user?.email}
          </p>

          <p className="mb-1">
            <strong>Company:</strong> {user?.company}
          </p>

          <p className="mb-3">
            <strong>Agency:</strong> {user?.agency}
          </p>

          <button
            className="btn btn-danger w-100"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </>
  );
};