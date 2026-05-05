import { useEffect, useRef } from "react";
import dp from "../assets/dp.jpg";
import { useSelector } from "react-redux";

const Outgoingmessage = ({ message, img, time }) => {
  const scroll = useRef(null);
  let {userData}=useSelector(state=>state.user)

  useEffect(() => {
    if (!scroll.current) return;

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
      <div className="relative max-w-[55%] md:max-w-[33%] ml-auto mb-4 mt-4">
        
        {/* MESSAGE BUBBLE */}
        <div className="relative bg-blue-600 text-white p-3 pb-6 rounded-2xl shadow">
          
          {/* Tail */}
          <span
            className="absolute -right-1.5 top-3 w-0 h-0
            border-t-[6px] border-b-[6px] border-l-[6px]
            border-t-transparent border-b-transparent border-l-blue-600"
          />

          {/* TEXT */}
          {message && (
            <p className="wrap-break-word text-sm pr-10">
              {message}
            </p>
          )}

          {/* IMAGE */}
          {img && (
            <img
              src={img}
              alt="sent"
              className="max-w-full rounded-lg mt-2"
              onLoad={() => {
                scroll.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "end",
                });
              }}
            />
          )}

          {/* TIME */}
          <span className="absolute bottom-1 right-2 text-[10px] text-white/80">
            {formatTime(time)}
          </span>
        </div>

        {/* DP ICON */}
        <img
          src={userData?.image || dp}
          alt="me"
          className="
            absolute -top-8 -left-13
            w-10 h-10 rounded-full
            border-2 border-white
            object-cover
          "
        />
      </div>

      {/* SCROLL ANCHOR */}
      <div ref={scroll} className="h-1 w-1" />
    </>
  );
};

export default Outgoingmessage;
