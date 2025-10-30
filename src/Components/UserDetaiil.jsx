import React from "react";
import { useLoaderData } from "react-router";

const UserDetaiil = () => {
  const user = useLoaderData();
  console.log(user);
  return (
    <div>
      <h3>User Detail</h3>
    </div>
  );
};

export default UserDetaiil;
