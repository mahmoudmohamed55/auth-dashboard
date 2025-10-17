import axios from "axios";
import { Outlet } from "react-router-dom";
import { useState, useContext, useEffect } from "react";
import Landing from "../Components/Loading";
import Cookies from "universal-cookie";
import { User } from "../context/Context";

function PersistLogin() {
  const context = useContext(User);
  const token = context.user.token;
  const [loading, setLoading] = useState(true);

  const cookie = new Cookies();
  const getToken = cookie.get("Bearer");

  useEffect(() => {
    async function refresh() {
      setLoading(true);
      try {
        const response = await axios.post(
          "http://127.0.0.1:8000/api/refresh",
          null,
          {
            withCredentials: true, // مهم جداً
            headers: {
              Authorization: "Bearer " + getToken,
            },
          }
        );

        // تحديث الكوكيز والـ context
        cookie.set("Bearer", response.data.token);
        
        context.setUser({
          userDetails: response.data.user,
          token: response.data.token,
        });
console.log(context);
      } catch (err) {
       
      } finally {
        setLoading(false);
      }
    }

    if (!token) {
      refresh();
    } else {
      setLoading(false);
    }
  }, [token, context]);

  return loading ? <Landing /> : <Outlet />;
}

export default PersistLogin;
