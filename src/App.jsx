import React, { useState } from 'react'

export const App = () => {

  const [count, setCount ] = useState(0);

 

  return (
    <div className='main'>
      <h2>Count is {count}</h2>
      <button onClick={() => setCount(count+1)}>Increment</button>
      <button onClick={() => setCount(count-1)}>Decrement</button>
    </div>
  )
}

export default App;
