import { useNavigate } from "react-router-dom";

export const Profile = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <>
      <div className="mobile-screen">
        <div className="w-100 text-center">
          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="Profile"
            className="rounded-circle mb-4"
          />

          <h2 className="fw-bold">
            {user?.name}
          </h2>

          <p className="text-muted mb-4">
            {user?.email}
          </p>

          <div className="card p-3 mb-4">
            <h5>User Details</h5>

            <p className="mb-1">
              <strong>Name:</strong> {user?.name}
            </p>

            <p className="mb-0">
              <strong>Email:</strong> {user?.email}
            </p>
          </div>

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