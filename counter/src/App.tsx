import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  let color = "black";
  if (count > 12) {
    color = "green";
  } else if (count < 0) {
    color = "red";
  }


  return (
    <div className='Box'>
      <h3>Counter</h3>
      <h2 style={{ color }}>{count}</h2>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  )
}

export default App
