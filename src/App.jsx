// revise usestate

// import React, { useState } from 'react'

// export const App = () => {

//   const [count, setCount ] = useState(0);

 

//   return (
//     <div className='main'>
//       <h2>Count is {count}</h2>
//       <button onClick={() => setCount(count+1)}>Increment</button>
//       <button onClick={() => setCount(count-1)}>Decrement</button>
//     </div>
//   )
// }

// export default App;


// *************************************************************************

// import React, { useState } from 'react';

// const App = () => {
//   const [naam, setNaam] = useState(""); // State to store input value

//   // Function to handle form submission
//   const SubmitHandler = (e) => {
//     e.preventDefault(); // Prevents page reload on form submit
//     alert(`You entered: ${naam}`); // Shows the value entered in the input
//     setNaam(""); // Optionally clear the input after submit
//   }

//   return (
//     <div>
//       <form onSubmit={SubmitHandler}>
//         <input
//           value={naam}
//           onChange={e => setNaam(e.target.value)} // Updates state as user types
//           type="text"
//           placeholder='Enter your task'
//         />
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   )
// }

// export default App;

// ******************************************************************************

import React, { useState } from 'react'



const App = () => {
  const [ userName, setUserName] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    alert({userName})
    setUserName("")
  }
  return (
    <div>
      <form onSubmit={submitHandler}>
        <input onChange={(e) => {
          setUserName(e.target.value);
        }}
         type="text" />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App;



