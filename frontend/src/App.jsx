import React, { useEffect } from 'react'
import {Routes, Route, Navigate} from 'react-router-dom'
import Signin from "./pages/signin"
import Signup from "./pages/signup"
import Profile from './pages/Profile'
import Home from './pages/Home'
import { useDispatch, useSelector } from 'react-redux'
import useCurrentUser from './customHooks/useCurrentUser'
import useOtherUser from './customHooks/useOtherUser'
import {io} from 'socket.io-client'
import { serverUrl } from './main'
import { getOnlineUsers, setSocket } from './redux/slice'

const App = () => {
  let{userData}=useSelector(state=>state.user)
  let dispatch=useDispatch();
  useCurrentUser();
  useOtherUser();
  useEffect(()=>{
    if(!userData?._id) return ;
    if(userData){
      const socket=io(`${serverUrl}`, {
      query:{
        userId:userData?._id
      }
    })
    dispatch(setSocket(socket))
    socket.on("getOnlineUsers",(users)=>{
      dispatch(getOnlineUsers(users))
    })

    return ()=>socket.close();
  }else{
    if(socket){
      dispatch(setSocket(null))
    }
  }
  },[userData])
  return (
    <div>
      <Routes>
          <Route path="/" element={userData?<Navigate to="/home"/>:<Signin/>}/>
          <Route path="/signup" element={userData?<Profile/>:<Signup/>}/>
          <Route path="/home" element={userData?<Home/>: <Navigate to="/"/>}/>
          <Route path="/profile" element={userData?<Profile/>: <Navigate to="/"/>}/>
      </Routes>
    </div>
  )
}

export default App
