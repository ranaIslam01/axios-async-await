import axios from "axios";
import React, { useEffect, useState } from "react";

const UserList3 = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setUsers(response.data);
      } catch (err) {
        console.log(err);
        setError("There was an error fetchning the user data");
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, []);

  if (loading) {
    return <h1>Loding data...</h1>;
  }
  if (error) {
    return <h1> {error}</h1>;
  }

  return (
    <div>
      <h1>User Data</h1>
      <ul>
        {users.map((user) => {
          return (
            <li key={user.id}>
              <h3>{user.name}</h3>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default UserList3;
