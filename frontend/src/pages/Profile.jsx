import "./Profile.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
function Profile() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setStudent(response.data.student);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load profile"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return <h2>Loading Profile...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-avatar">
          {student?.fullName?.charAt(0).toUpperCase()}
        </div>

        <h1>Student Profile</h1>

        <div className="profile-info">
          <p><strong>Full Name:</strong> {student?.fullName}</p>
          <p><strong>Email Address:</strong> {student?.email}</p>
        </div>

        <Link to="/dashboard" className="profile-back">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default Profile;
