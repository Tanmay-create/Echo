import axios from "axios";
import { serverUrl } from "../main";
import { useDispatch } from "react-redux";
import { setOtherUserData} from "../redux/slice";
import { useEffect } from "react";

const useOtherUser = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/details/getotherusers`,
          { withCredentials: true }
        );
        dispatch(setOtherUserData(result?.data));
      } catch (err) {
        console.log(err);
      }
    };

    fetchUser();
  }, [dispatch]);
};

export default useOtherUser;
