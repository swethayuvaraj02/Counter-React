import { useState } from 'react'
import './counter.css'

function Counter() {
  const [count, setCount] = useState(0)
  
  const decreaseCount = () => {
    setCount((current) => current - 1)
  }

  const increaseCount = () => {
    setCount((current) => current + 1)
    }

  return (
    
    <div className="counter">
        
      <h1>
        Counter
        </h1>

      <p className="count">
        {count}
        </p>

      <div className="controls">

        <button type="button" onClick={decreaseCount}> - </button>
        <button type="button" onClick={increaseCount}> + </button>

      </div>
    </div>
  )
}

export default Counter
