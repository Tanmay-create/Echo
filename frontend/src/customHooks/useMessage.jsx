import axios from "axios";
import { serverUrl } from "../main";
import { useDispatch } from "react-redux";
import { useContext, useEffect } from "react";
import SpreadContext from "../context/context";
import { setMessageData } from "../redux/message.slice";

const useMessage = () => {
  const dispatch = useDispatch();
  const{selectedUser, change}=useContext(SpreadContext)

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/message/getmessage/${selectedUser._id}`,
          { withCredentials: true }
        );
        dispatch(setMessageData(result.data));
        console.log(result)
      } catch (err) {
        console.log(err);
      }
    };

    fetchMessage();
  }, [ change, selectedUser]);
};

export default useMessage;
