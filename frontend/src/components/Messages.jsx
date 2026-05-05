import React, { useEffect } from 'react'
import Incomingmessage from './Incomingmessage'
import Outgoingmessage from './Outgoingmessage'
import { useDispatch, useSelector } from 'react-redux'
import { setMessageData } from '../redux/message.slice'

const Messages = ({activeChat}) => {
  let {messageData}=useSelector(state=>state.message)
  let {userData}=useSelector(state=>state.user)
  const dispatch = useDispatch();
  const { socket } = useSelector(state => state.user);

  useEffect(() => {
  if (!socket) return;

  const handleMessage = (msg) => {
    dispatch(
      setMessageData([...messageData, msg])
    );
  };

  socket.on("setMessage", handleMessage);

  return () => {
    socket.off("setMessage", handleMessage);
  };
}, [socket, messageData, dispatch]);


  return (
    <div
        className="flex-1 px-4 md:px-6 py-4 overflow-y-auto bg-[#f4f6fb]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 1px 1px, rgba(0,0,0,0.04) 1px, transparent 0),
            radial-gradient(circle at 20px 20px, rgba(0,0,0,0.03) 1px, transparent 0)
          `,
          backgroundSize: "40px 40px",
        }}
      >
        
        {messageData&&(messageData?.map((msg)=>
          msg.sender==userData._id?(<Outgoingmessage time={msg.createdAt} message={msg.message} img={msg.image}/>):(
       <Incomingmessage time={msg.createdAt} message={msg.message} img={msg.image} activeChat={activeChat}/>)
        ))}
      </div>

  )
}

export default Messages
