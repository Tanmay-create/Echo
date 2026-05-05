import axios from "axios";
import { serverUrl } from "../main";
import { useDispatch } from "react-redux";
import { setUserData, clearData } from "../redux/slice";
import { useEffect } from "react";

const useCurrentUser = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/details/currentuser`,
          { withCredentials: true }
        );
        dispatch(setUserData(result.data));
      } catch (err) {
        console.log(err);
      }
    };

    fetchUser();
  }, [dispatch]);
};

export default useCurrentUser;
