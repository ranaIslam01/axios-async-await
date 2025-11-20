import React from 'react';

const CreateUserFrom = () => {
   return (
      <div>
         <form>
            <input type="text" placeholder='Plase Enter Your Name' required/>
            <button type='submit'>Create User</button>
         </form>
      </div>
   );
};

export default CreateUserFrom;