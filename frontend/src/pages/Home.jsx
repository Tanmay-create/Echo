import React, { useState } from "react";
import Sidebar from "../components/sidebar";
import Chat from "../components/chat";

const Home = () => {
  const [activeChat, setActiveChat] = useState(null);

  return (
    <div className="h-screen w-screen bg-red-100 flex overflow-hidden">

      {/* ───────── SIDEBAR ───────── */}
      <div
        className={`
          ${activeChat ? "hidden md:flex" : "flex"}
          md:flex
        `}
      >
        <Sidebar setActiveChat={setActiveChat} />
      </div>

      {/* ───────── CHAT AREA ───────── */}
      <div
        className={`
          ${activeChat ? "flex" : "hidden"}
          md:flex flex-1
        `}
      >
        <Chat activeChat={activeChat} setActiveChat={setActiveChat} />
      </div>

    </div>
  );
};

export default Home;
