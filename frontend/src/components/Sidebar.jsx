import React, { useState } from "react";
import User from "./User";
import { IoArrowBack } from "react-icons/io5";
import axios from "axios";
import { serverUrl } from "../main";
import { clearData } from "../redux/slice";
import { useDispatch, useSelector } from "react-redux";
import dp from "../assets/dp.jpg";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ setActiveChat }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [activeFilter, setActiveFilter] = useState("All");
  const [profile, setProfile] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false); // ✅ hamburger menu
  const [search, setSearch] = useState("");


  const { userData, otherUserData } = useSelector((state) => state.user);

  const handleLogout = async () => {
    try {
      await axios.post(
        `${serverUrl}/api/auth/logout`,
        {},
        { withCredentials: true }
      );
      dispatch(clearData());
    } catch (err) {
      console.log(err);
    }
  };

  const filteredUsers = otherUserData?.filter(user =>
  user.name?.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div className="h-screen flex bg-gray-100 w-screen sm:w-auto">

      {/* ───────── MOBILE HAMBURGER ───────── */}
      {!profile && (
        <div className="md:hidden fixed top-4 right-4 z-50">
          <button
            onClick={() => setMobileMenu((prev) => !prev)}
            className="p-2 rounded-lg bg-white shadow border"
          >
            ☰
          </button>
        </div>
      )}

      {/* ───────── MOBILE MENU (PROFILE + SETTINGS ONLY) ───────── */}
      {!profile && mobileMenu && (
        <div className="md:hidden fixed top-16 right-4 z-50 bg-white border shadow-lg rounded-xl p-4 flex flex-col gap-4">

          {/* Profile */}
          <div
            className="w-10 h-10 rounded-full bg-linear-to-br from-blue-500 to-indigo-500
            text-white flex items-center justify-center font-bold shadow cursor-pointer"
            onClick={() => {
              setProfile(true);
              setMobileMenu(false);
            }}
          >
            <img
              src={userData.image || dp}
              alt="user"
              className="rounded-full object-cover w-full h-full"
            />
          </div>

          {/* Settings */}
          <button className="text-gray-500 hover:text-blue-600 transition text-xl">
            ⚙️
          </button>
        </div>
      )}

      {/* ───────── PROFILE PANEL ───────── */}
      {profile && (
        <div className="w-full sm:w-180 md:w-90 bg-white flex flex-col shadow-md h-full">
          <div
            className="h-14 flex items-center gap-3 px-4"
            onClick={() => setProfile(false)}
          >
            <IoArrowBack size={22} className="text-blue-600 cursor-pointer" />
            <h2 className="text-lg font-semibold">Profile</h2>
          </div>

          <div className="flex justify-center py-6">
            <div className="w-28 h-28 rounded-full shadow-lg">
              <img
                src={userData.image || dp}
                alt="user"
                className="rounded-full object-cover w-full h-full"
              />
            </div>
          </div>

          <div className="flex-1 px-5 space-y-4">
            <div>
              <p className="text-xs text-gray-400">Your name</p>
              <p className="font-medium">{userData.name}</p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Email</p>
              <p>{userData.email}</p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Phone</p>
              <p>{userData.phone}</p>
            </div>
          </div>

          <div className="px-5 py-4 space-y-2">
            <button
              className="w-full py-2 rounded-lg bg-blue-600 text-white"
              onClick={() => navigate("/profile")}
            >
              Edit profile
            </button>

            <button
              className="w-full py-2 rounded-lg bg-red-700 text-white"
              onClick={handleLogout}
            >
              Log out
            </button>
          </div>
        </div>
      )}

      {/* ───────── LEFT ICON RAIL (DESKTOP ONLY) ───────── */}
      {!profile && (
        <>
          <div
            className="
              hidden md:flex
              w-16 bg-white border-r
              flex-col justify-end items-center
              py-4 gap-6 shadow-sm
            "
          >
            {/* Profile */}
            <div
              className="w-10 h-10 rounded-full bg-linear-to-br from-blue-500 to-indigo-500
              text-white flex items-center justify-center font-bold shadow cursor-pointer"
              onClick={() => setProfile(true)}
            >
              <img
                src={userData.image || dp}
                alt="user"
                className="rounded-full object-cover w-full h-full"
              />
            </div>

            {/* Settings */}
            <button className="text-gray-500 hover:text-blue-600 transition">
              ⚙️
            </button>
          </div>

          {/* ───────── MAIN SIDEBAR ───────── */}
          <div className="w-full sm:w-180 md:w-90 bg-white flex flex-col shadow-md pt-3">
            <div className="h-16 flex items-center px-6">
              <h2 className="text-3xl font-bold text-blue-600">Echo</h2>
            </div>

           <div className="px-6 py-4 relative">
  {/* Search input */}
  <div className="flex items-center gap-3 bg-gray-100 px-4 py-2 rounded-xl focus-within:ring-2 focus-within:ring-blue-500">
    🔍
    <input
      type="text"
      placeholder="Search conversations"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="bg-transparent outline-none w-full text-sm"
    />
  </div>

  {/* 🔥 Popup search results */}
  {search && (
    <div className="absolute top-16 left-6 right-6 bg-white shadow-lg rounded-xl border z-50 max-h-72 overflow-y-auto">
      
      {filteredUsers.length > 0 ? (
        filteredUsers.map((user) => (
          <div
            key={user._id}
            onClick={() => {
              setActiveChat(user);
              setSearch("");
            }}
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 cursor-pointer"
          >
            {/* Avatar */}
            <img
              src={user.image || dp}
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover"
            />

            {/* Name */}
            <div className="text-sm font-medium text-gray-800">
              {user.name}
            </div>
          </div>
        ))
      ) : (
        <p className="px-4 py-3 text-sm text-gray-500">
          No results found
        </p>
      )}
    </div>
  )}
</div>


            <div className="px-6 flex gap-2 pb-3 overflow-x-auto">
              {["All", "Unread", "Groups"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-1.5 rounded-full text-sm
                    ${
                      activeFilter === filter
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-600"
                    }
                  `}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="overflow-y-auto">
              {otherUserData.map((user) => (
                <User
                  key={user._id}
                  user={user}
                  setActiveChat={setActiveChat}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Sidebar;
