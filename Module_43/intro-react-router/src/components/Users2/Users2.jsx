import React, { use } from "react";
import User from "../User/User";

const Users2 = ({ usersPromise }) => {
  const users = use(usersPromise);
  console.log("Users 2 suspense data load", users);
  return (
    <div>
      <h2>This is Users 2 </h2>
      <div>
        {users.map((user) => (
          <User key={user.id} user={user}></User>
        ))}
      </div>
    </div>
  );
};

export default Users2;
