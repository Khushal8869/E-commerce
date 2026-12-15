import React, { useContext } from "react";
import UserContext from "../../context/user/UserContext";

const Profile = () => {
  const { user } = useContext(UserContext);
  if (!user) return <div className="container mt-4">Please login to view profile.</div>;
  return (
    <div className="container mt-4">
      <div className="card card-modern p-3">
        <div className="card-body">
          <h4>{user.name}</h4>
          <div className="muted-small">{user.email}</div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
