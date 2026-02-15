
import React, { useEffect } from 'react'

const ConsoleMessage = () => {

    useEffect(()=>{
        console.log('Component load!');
    }, [])

  return (
    <div>
      Watch the console
    </div>
  )
}

export default ConsoleMessage
