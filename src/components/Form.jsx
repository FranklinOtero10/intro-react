
import React, {useState} from 'react'

const Form = () => {

    const [formData, setFormData] =useState({name: '', lastName: ''});

    const changeText = (event) =>{
    const {name, value} = event.target;
    setFormData(prevState => ({
        ...prevState, [name]:value
    }))

  }

  const sendData = (event) =>{
    
    event.preventDefault();
    console.log(`Full name: ${formData.name} ${formData.lastName}`)

  }

    return (
        
        <form  onSubmit={sendData}>
            <input
                type="text"
                name='name'
                placeholder='Write your name'
                value={formData.name}
                onChange={changeText}
            />
            <input
                type="text"
                name='lastName'
                placeholder='Write your last name'
                value={formData.lastName}
                onChange={changeText}
            />
            
            <button 
            type='submit'>
                Enviar
            </button>
            {/* <p>Full name: <strong>{formData.name} {formData.lastName}</strong> </p> */}
        </form>
    )
}

export default Form
