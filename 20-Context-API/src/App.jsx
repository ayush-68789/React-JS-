import React, { useContext } from 'react'
import UserContext from './context/User.context'
import Profile from './components/Profile';

const App = () => {
    const user = useContext(UserContext) ;
    return (
        <div>
            <h1>{user.name}</h1>
            <Profile />
        </div>
    )
}

export default App