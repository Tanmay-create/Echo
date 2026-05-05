import React, { useContext, useRef, useState } from "react";
import Messages from "./Messages";
import { IoSend, IoArrowBack} from "react-icons/io5";
import { MdAdd } from "react-icons/md";
import SpreadContext from "../context/context";
import dp from '../assets/dp.jpg'
import axios from "axios";
import { serverUrl } from "../main";
import useMessage from "../customHooks/useMessage";
import { useSelector } from "react-redux";

const SpecificChat = ({ activeChat, setActiveChat }) => {

useMessage();

  const fileRef = useRef(null);
  const [message, setMessage] = useState("");
  const[backendImage, setBackendImage]=useState(null);
  let {onlineUsers}=useSelector(state=>state.user)
  
  



  const {
    setFiles,
    previewFile,
    setPreviewFile,
    setChange
  } = useContext(SpreadContext);

  const handleClick = () => {
    fileRef.current.click();
  };

  // STEP 1: select → preview
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewFile(file);
      setBackendImage(file)
      e.target.value = "";
    }
  };


  // STEP 2: send → move preview to chat
  const handleSend = async () => {
  // nothing to send
  if (!message && !previewFile) return;

  

  // send text + file together
  
  setPreviewFile(null);


    let formdata= new FormData();
    formdata.append("message",message);
    if(backendImage){
      formdata.append("image",backendImage)
    }
      try{
          let result= await axios.post(`${serverUrl}/api/message/sendmessage/${activeChat._id}`, formdata,{withCredentials:true})

          console.log(result.data)
      }catch(err){
        console.log(err)
      }

  // reset input
  setMessage("");
  setBackendImage(null);
  setChange(prev=>!prev)
};


  return (
    <div className="flex-1 flex flex-col">

      {/* HEADER */}
      <div className="h-14 md:h-16 bg-blue-600 flex items-center px-4 md:px-6 gap-4 shadow-sm">
        <button className="cursor-pointer" onClick={()=>{
          setActiveChat(prev=> !prev)
        }}><IoArrowBack size={22} color="white"/></button>
        <div className="relative w-10 h-10 md:w-11 md:h-11 rounded-full bg-linear-to-br from-gray-200 to-gray-300 flex items-center justify-center font-semibold shadow">
          <img src={activeChat.image || dp} alt="user"  className="rounded-full object-cover w-full h-full"/>

          {onlineUsers?.includes(activeChat._id )&& (
    <span
      className="
        absolute bottom-0 right-0
        w-3 h-3
        bg-green-500
        border-2 border-white
        rounded-full
        z-10
      "
    />
  )}
        </div>
        <div>
          <h2 className="font-bold text-1xl text-white">{activeChat.name}</h2>
          {onlineUsers?.includes(activeChat._id) &&(<span className="text-xs font-semibold text-white/90">Online</span>)}
        </div>
      </div>

      {/* MESSAGES */}
      <Messages activeChat={activeChat}/>

      {/* 🟢 PREVIEW SECTION (WHATSAPP STYLE) */}
      {previewFile && (
        <div className="bg-gray-100 p-3 border-t flex items-center gap-3">
          <div className="w-24 h-24 rounded-lg overflow-hidden bg-black">
            {previewFile.type.startsWith("image/") && (
              <img
                src={URL.createObjectURL(previewFile)}
                alt="preview"
                className="w-full h-full object-cover"
              />
            )}

            {previewFile.type.startsWith("video/") && (
              <video
                src={URL.createObjectURL(previewFile)}
                className="w-full h-full object-cover"
                controls
              />
            )}
          </div>

          <button
            onClick={() => setPreviewFile(null)}
            className="text-red-500 text-sm"
          >
            Cancel
          </button>
        </div>
      )}

      {/* INPUT BAR */}
      <div className="h-14 md:h-16 bg-white border-t flex items-center px-3 md:px-4 gap-3">

        <input
          type="file"
          hidden
          ref={fileRef}
          accept="image/*,video/*"
          onChange={handleFile}
        />

        <button
          onClick={handleClick}
          className="w-9 h-9 rounded-full flex items-center justify-center
          text-gray-500 hover:text-blue-600 cursor-pointer hover:bg-gray-100 transition"
        >
          <MdAdd size={18} />
        </button>

        <input
  type="text"
  placeholder="Type a message..."
  value={message}
  onChange={(e) => setMessage(e.target.value)}
  className="flex-1 px-4 py-2 rounded-xl border focus:outline-none"
/>


        <button
          onClick={handleSend}
          
          className={"w-10 h-10 rounded-full flex items-center justify-center transition shadow bg-blue-600 cursor-pointer text-white hover:bg-blue-700 "}
        >
          <IoSend size={18} />
        </button>
      </div>
    </div>
  );
};

export default SpecificChat;
