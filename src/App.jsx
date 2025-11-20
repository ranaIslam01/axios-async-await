import React from 'react';
import UserList from './Components/Get method/UserList';
import UserList2 from './Components/Get method/UserList2';
import UserList3 from './Components/Get method/UserList3';
import UserList4 from './Components/Get method/UserList4';
import CreateUserFrom from './Components/Post method/CreateUserFrom';
import DataManager from './Components/AllMethod/DataManager';
import CreateUserFrom2 from './Components/Post method/CreateUserFrom2';

const App = () => {
  return (
    // <div>
    //   <DataManager></DataManager>
    // </div>
    <div className='flex justify-center items-center h-screen bg-black text-white'>
      {/* <CreateUserFrom></CreateUserFrom> */}
      <CreateUserFrom2></CreateUserFrom2>

    </div>
  );
};

export default App;