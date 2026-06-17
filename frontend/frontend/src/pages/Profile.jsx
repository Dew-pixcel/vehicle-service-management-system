import { useEffect, useState } from "react";
import API from "../services/api";

export default function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await API.get("/api/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProfile(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!profile) {
    return <div className="page">Loading profile...</div>;
  }

  return (
    <div className="page">
      <h1>My Profile</h1>

      <div className="profile-card">
        <h2>{profile.name}</h2>

        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>Phone:</strong> {profile.phone}</p>
        <p><strong>Role:</strong> {profile.role}</p>
        <p><strong>Created At:</strong> {profile.created_at}</p>
      </div>
    </div>
  );
}