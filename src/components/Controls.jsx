import React from 'react'

const Controls = ({setCounter}) => {
  return (
    <div>
      <button
                onClick={() => setCounter( prev => prev + 1 )}
            >
                Increment
            </button>
            <button
                onClick={() => setCounter( prev => prev - 1 )}
            >
                Decrement
            </button>
            <button
                onClick={() => setCounter( 0 )}
            >
                Reset
            </button>
    </div>
  )
}

export default Controls
