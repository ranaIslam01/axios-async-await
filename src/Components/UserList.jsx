import axios from 'axios';
import React, { useEffect, useState } from 'react';

const UserList = () => {
   const [users,setUsers] = useState([]);
   const [loding, setLoding] = useState(true);

   useEffect(() => {
      axios.get('https://jsonplaceholder.typicode.com/users')
      .then(res => {
         setUsers(res.data);
         setLoding(false);
      })
      .catch((error) => {
         console.log("There was on error fetching the user data", error);
         setLoding(false);
      })
   },[])

   if(loding) {
      return <h1>Loding data...</h1>
   }


   return (
      <div>
         <ul>
            {
               users.map((user) => {
                  return(
                     <li key={user.id}>
                        <h3>{user.name}</h3>
                     </li>
                  )
               })
            }
         </ul>
      </div>
   );
};

export default UserList;