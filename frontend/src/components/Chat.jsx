import React from "react";
import Welcome from "./Welcome";
import SpecificChat from "./SpecificChat";

const Chat = ({ activeChat, setActiveChat }) => {

  return (
    <>
    {activeChat &&(<SpecificChat activeChat={activeChat} setActiveChat={setActiveChat}/>)}
    {!activeChat && (<Welcome/>)}
    </>
    
  );
};

export default Chat;
