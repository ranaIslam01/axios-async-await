import axios from "axios";
import React, {useEffect, useState } from "react";

const UserList4 = () => {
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
        setError("There was an error fetching the user data");
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, []);

  if (loading) {
    return <h2 className="flex justify-center items-center text-center text-5xl font-bold h-screen">Loading data...</h2>;
  }
  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold text-center py-10">User data for axios async/await</h1>
      <ul className="grid grid-cols-3 gap-10 px-10 pb-10 text-3xl">
        {users.map((user) => {
          return (
            <li className="bg-red-400 p-4 shadow-md rounded-md " key={user.id}>
               <h2 className="hover:text-green-600 hover:underline cursor-pointer">{user.name}</h2>
               <h3 className="hover:text-green-600 hover:underline cursor-pointer">{user.username}</h3>
               <h4 className="hover:text-green-600 hover:underline cursor-pointer">{user.email}</h4>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default UserList4;
