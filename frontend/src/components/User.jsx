
import React, { useContext } from 'react'
import dp from '../assets/dp.jpg'
import SpreadContext from '../context/context'
import { useSelector } from 'react-redux'

const User = ({user, setActiveChat}) => {

  let {setSelectedUser}=useContext(SpreadContext)
  let {onlineUsers}=useSelector(state=>state.user)
  let {messageData}=useSelector(state=>state.message)


  const handleUser=()=>{
    setActiveChat(user);
    setSelectedUser(user);

  }

  const formatTime = (isoString) => {
  return new Date(isoString).toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).toLowerCase();
};
  return (
    <div
              key={user._id}
              onClick={handleUser}
              className="flex items-center gap-4 px-6 py-4 cursor-pointer hover:bg-gray-50 transition"
            >
              {/* Avatar */}
              <div className="relative w-12 h-12 rounded-full bg-linear-to-br from-gray-200 to-gray-300 flex items-center justify-center font-semibold shadow-sm">
               <img src={user.image || dp} alt="user"  className="rounded-full object-cover w-full h-full"/>
               

              {onlineUsers?.includes(user._id) &&  (<span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>)}
                 
              
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0 border-b border-gray-100 pb-2">
                <div className="flex justify-between gap-2">
                  <h3 className="font-medium text-gray-800 truncate">
                    {user.name}
                  </h3>
                  <span className="text-xs text-gray-400 shrink-0">
                     {messageData && (messageData[0]?.receiver==user._id || messageData[0]?.sender==user._id) && formatTime(messageData[messageData.length-1].createdAt)}
                      
                    
                  </span>
                </div>

                <div className="flex justify-between items-center mt-1 gap-2">
                  <p className="text-sm text-gray-500 truncate">
                      {messageData?.length > 0 &&  (messageData[0]?.receiver==user._id || messageData[0]?.sender==user._id) &&
 messageData[messageData.length - 1]?.message
   ?.slice(0, 9)
   .concat("...")}
                  </p>

                  
                    <span className="bg-blue-600 text-white text-xs font-semibold px-2 rounded-full shrink-0">
                     {messageData && (messageData[0]?.receiver==user._id || messageData[0]?.sender==user._id ) && messageData.length}
                    </span>
                  
                </div>
              </div>
            </div>
  )
}

export default User

