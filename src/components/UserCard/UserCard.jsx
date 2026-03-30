import React from "react";
import "./UserCard.css";

const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <img className="user_photo" src={user.image} alt={`${user.firstName} ${user.lastName}`} />
      <h3>{user.firstName} {user.lastName}</h3>
      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
    </div>
  );
};

export default UserCard;