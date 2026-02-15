
import React, {useState} from 'react'

const inputTxt = () => {

  const [text, setText] = useState('');

  const changeText = (event) =>{
    setText(event.target.value);
  }


  return (
    <div>
      <input type="text" 
      value={text}
      onChange={changeText}
      placeholder='Text here!' 
      />
      <p>You have written: <strong>{text}</strong> </p>
    </div>
  )
}

export default inputTxt
