import React, { useState } from 'react'
import Logout from './Logout';
import Login from './Login';

const Session = () => {

    const [ isLoggedIn, setIsLoggedIn ] = useState(false);

    return (
        <div>
            {isLoggedIn ? <Logout /> : <Login />}
            <button
                onClick={()=>setIsLoggedIn(!isLoggedIn)}
            >{isLoggedIn ? 'Log out' : 'Log in'}</button>
        </div>
    )
}

export default Session
