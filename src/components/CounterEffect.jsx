import React, { useEffect, useState } from 'react'

const CounterEffect = () => {

    const [counter, setCounter] = useState(0)

    useEffect(()=> {
        console.log(`Counter: ${counter}`);
    }, [counter])

  return (
    <div>
      <p>You have clic {counter} times</p>
      <button onClick={()=>setCounter( counter + 2)}>Increment</button>
    </div>
  )
}

export default CounterEffect
