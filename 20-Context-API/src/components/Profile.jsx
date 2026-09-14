import React, { useContext } from 'react'
import UserContext from '../context/User.context'

const Profile = () => {
    const roll = useContext(UserContext) 
  return (
    <div>Profile roll {roll.roll}</div>
  )
}

export default Profile