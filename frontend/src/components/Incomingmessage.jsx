import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import dp from '../assets/dp.jpg'

const Incomingmessage = ({ message, img, activeChat, time}) => {
  const scroll = useRef(null);
  let {userData}=useSelector(state=>state.user)

  useEffect(() => {
    if (!scroll.current) return;

    // Force scroll AFTER layout & paint
    requestAnimationFrame(() => {
      setTimeout(() => {
        scroll.current.scrollIntoView({
          behavior: "smooth",
          block: "end",
        });
      }, 50);
    });
  }, [message, img]);

  const formatTime = (isoString) => {
  return new Date(isoString).toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).toLowerCase();
};

  return (
    <>
      <div className="relative max-w-[85%] md:max-w-md bg-blue-600 p-3 rounded-2xl shadow mb-4">
        {/* LEFT TAIL */}
        <span
          className="absolute -left-1.5 top-3 w-0 h-0 
          border-t-[6px] border-b-[6px] border-r-[6px]
          border-t-transparent border-b-transparent border-r-white"
        />

        {/* RIGHT TAIL */}
        <span
          className="absolute -right-1.5 top-3 w-0 h-0 
          border-t-[6px] border-b-[6px] border-l-[6px]
          border-t-transparent border-b-transparent border-l-blue-600"
        />

        {/* IMAGE */}
        {img && (
          <img
            src={img}
            alt="message"
            className="w-full max-w-xs rounded-lg mb-2"
            onLoad={() => {
              scroll.current?.scrollIntoView({
                behavior: "smooth",
                block: "end",
              });
            }}
          />
        )}

        {/* TEXT */}
        {message && (
          <span className="wrap-break-word text-sm">
            {message}
          </span>
        )}
         <img
                  src={activeChat?.image || dp}
                  alt="me"
                  className="
                    absolute -top-11 -left-3
                    w-10 h-10 rounded-full
                    border-2 border-white
                    object-cover
                  "
                />
                <span className="absolute bottom-1 right-2 text-[10px] text-white/80">
            {formatTime(time)}
          </span>
      </div>

      {/* SCROLL ANCHOR */}
      <div ref={scroll} className="w-10 h-10"/>
    </>
  );
};

export default Incomingmessage;
