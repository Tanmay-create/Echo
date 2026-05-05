import { useRef, useState, useEffect} from "react";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import dp from '../assets/dp.jpg'
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { serverUrl } from "../main";
import { setUserData } from "../redux/slice";

const SaveProfile = ({ onBack }) => {

    const navigate=useNavigate();
    const image=useRef();
    const [BackendImage, setBackendImage]=useState(null);
    const {userData}=useSelector(state=>state.user);
    const[frontendImage, setFrontendImage]=useState(userData.image||dp);
    const[phone,setPhone]=useState("");
    let dispatch=useDispatch();

    useEffect(() => {
  if (userData?.phone) {
    setPhone(userData.phone);
  }
}, [userData]);


    const handleImage=()=>{
      image.current.click();
    }

    const handleSetting=(e)=>{
      let file=e.target.files[0];
      setFrontendImage(URL.createObjectURL(file))
      setBackendImage(file)

    }

    const handleSubmit=async(e)=>{

      try{
        e.preventDefault();
        let formdata= new FormData();
        formdata.append("phone", phone);
        if(BackendImage){
        formdata.append("image", BackendImage)
        }


        let result=await axios.put(`${serverUrl}/api/details/editprofile`, 
                         formdata,
                         {withCredentials:true})
        console.log(result.data)                 

        dispatch(setUserData(result.data))
        setFrontendImage(userData.image)
        navigate("/home")

      }catch(err){
        console.log(err)
      }

    }

  return (
    <div className="min-h-screen w-full bg-gray-100 flex justify-center">

      {/* MAIN CONTAINER */}
      <div className="w-full max-w-md bg-white flex flex-col shadow-lg">

        {/* ───────── HEADER ───────── */}
        <div className="h-16 flex items-center gap-3 px-4 bg-blue-600">
          <button
            onClick={()=>navigate("/home")}
            className="text-white hover:bg-white/20 p-2 rounded-full cursor-pointer"
          >
            <IoArrowBack size={22} />
          </button>

          <h2 className="text-lg font-semibold text-white">
            Edit profile
          </h2>
        </div>

        {/* ───────── PROFILE PHOTO ───────── */}
        <input type="file" accept="image/*" hidden ref={image} onChange={handleSetting}/>
        <div className="flex flex-col items-center py-8">

          <div className="relative">
            <div
              className="
                w-32 h-32 rounded-full
                bg-linear-to-br from-blue-500 to-indigo-600
                flex items-center justify-center
                text-white text-4xl font-bold
                shadow-lg cursor-pointer
              " onClick={handleImage}
            >
              {!frontendImage? <img src={dp} alt="user's image" className="rounded-full w-full h-full object-cover"/>:<img src={frontendImage} alt="user's image" className="rounded-full w-full h-full object-cover"/>}
            </div>

            {/* Online dot */}
            <span className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
          </div>

          <button className="mt-4 text-blue-600 text-sm font-medium hover:underline">
            Change profile photo
          </button>
        </div>

        {/* ───────── FORM ───────── */}
        <div className="flex-1 px-6 space-y-6">

          {/* NAME */}
          <div>
            <label className="text-xs text-gray-500 block mb-1">
              Name
            </label>
            <input
              type="text"
              value={userData.name}
              className="
                w-full px-4 py-2.5
                border rounded-lg
                focus:outline-none focus:ring-2
                focus:ring-blue-500
                text-sm cursor-not-allowed
              " readOnly
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-xs text-gray-500 block mb-1">
              Email
            </label>
            <input
              type="email"
              value={userData.email}
              className="
                w-full px-4 py-2.5
                border rounded-lg
                focus:outline-none focus:ring-2
                focus:ring-blue-500
                text-sm cursor-not-allowed
              " readOnly
            />
          </div>

          {/* PHONE */}
          <div>
            <label className="text-xs text-gray-500 block mb-1">
              Phone
            </label>
            <input
              type="tel"
              value={phone}
              className="
                w-full px-4 py-2.5
                border rounded-lg
                focus:outline-none focus:ring-2
                focus:ring-blue-500
                text-sm
              " placeholder="phone" onChange={(e)=>setPhone(e.target.value)}
            />
          </div>
        </div>

        {/* ───────── SAVE ACTION ───────── */}
        <div className="px-6 py-5  bg-white">
          <button
            className="
              w-full py-3
              rounded-xl
              bg-blue-600
              text-white
              font-semibold
              hover:bg-blue-700
              transition cursor-pointer
            " onClick={handleSubmit}
          >
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default SaveProfile;
