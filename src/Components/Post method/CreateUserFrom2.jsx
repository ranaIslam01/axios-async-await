import axios from 'axios';
import React, { useState } from 'react';

const CreateUserFrom2 = () => {
   const [name, setName] = useState('');
   const handleSubmit = async (e) => {
      e.preventDefault();
      try{
         const newUser = {name: name};
         const response = await axios.post('https://jsonplaceholder.typicode.com/user',newUser);
         alert(`user ${response.data.name} created`);
         console.log("new user created: ", response.data)
         setName('');
      }
      catch(error){
         alert("User craeted a problem")
         console.error("Kha error",error)
      }
   }
   return (
      <div className='w-100'>
         <form className='flex flex-col items-end justify-center gap-4' onSubmit={handleSubmit}>
            <input className='md:w-full w-50 p-4 border border-gray-200 rounded-md' onChange={(e) => setName(e.target.value)} type="text" placeholder='Enter your name' value={name} required />
            <button className=' cursor-pointer px-6 py-2 rounded-md bg-blue-600' type='submit'>Create User</button>
         </form>
      </div>
   );
};

export default CreateUserFrom2;