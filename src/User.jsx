import React, { use, useState } from "react";
import { Link } from "react-router";

const User = ({ userPromise }) => {
  const initialUser = use(userPromise);

  const [users, setUsers] = useState(initialUser);
  console.log(users);
  const handleUser = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log(name, email);
    const newUser = { name, email };

    // save this user to database

    fetch("http://localhost:3000/user", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(" After saving user a", data);
        if (data.insertedId) {
          newUser._id = data.insertedId;
          const newUsers = [...users, newUser];
          setUsers(newUsers);
          alert("user Added successfully");
          e.target.reset();
        }
      });
  };

  const handledeletUser = (id) => {
    console.log("Delet koro", id);
    fetch(`http://localhost:3000/user/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.deletedCount) {
          alert("delete Successfully");
          const remainUser = users.filter((user) => user._id !== id);
          setUsers(remainUser);
        }
      });
  };

  return (
    <div>
      <h3>Users:{users.length}</h3>
      <form onSubmit={handleUser}>
        <input type="text" name="name" />
        <br />
        <input type="email" name="email" id="" />
        <br />
        <input type="submit" value="ADD User" />
      </form>
      <p>----------------</p>
      <div>
        {users.map((user) => (
          <p key={user._id}>
            {user.name} : {user.email}
            <Link to={`/user/${user._id}`} >Details</Link>
            <br />
            <Link to={`/update/${user._id}`} >Edit</Link>
            <button onClick={() => handledeletUser(user._id)}>X</button>
          </p>
        ))}
      </div>
    </div>
  );
};

export default User;
