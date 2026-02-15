
import React, { useState } from 'react'

const MessageConditional = () => {

    const [message, setMessage] = useState('');

  return (
    <div>
        <input 
        type="text"
        placeholder='type your message here'
        value={message}
        onChange={(e) => setMessage(e.target.value)}
         />

         {message ? <p>Your message: {message}</p> : <p>No messages</p>}
         {message && <button onClick={() => {alert(`Message send. Message: ${message}`)}}>Send</button>}
    </div>
  )
}

export default MessageConditional
