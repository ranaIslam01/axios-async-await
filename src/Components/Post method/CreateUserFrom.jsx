import axios from "axios";
import { useState } from "react";

const CreateUserFrom = () => {
  const [name, setName] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const newUser = {name: name}
      const response = await axios.post('https://jsonplaceholder.typicode.com/users', newUser)
      alert(`user ${response.data.name} create kora hoyese`);
      console.log("create user: ", response.data);
      setName("")
    }
    catch(err){
      console.error("Kha error",err);
      alert("user create a problem")
    }
  
  }
  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 items-end w-50 md:w-100">
        <input onChange={(e) => setName(e.target.value)} type="text" placeholder="Enter the name" required value={name} className="p-3 rounded-md border w-full border-gray-300" />
        <button
        type="submit"
          className="px-6 py-2 bg-blue-600 rounded-md
        "
        >
          Create User
        </button>
      </form>
    </div>
  );
};

export default CreateUserFrom;
