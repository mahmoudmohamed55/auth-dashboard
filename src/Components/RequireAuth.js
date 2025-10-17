import { useContext, useEffect } from "react";
import { User } from "../context/Context";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import Cookies from "universal-cookie";

function RequireAuth() {
  const context = useContext(User);
  const location = useLocation();
  const cookie = new Cookies();
  const getToken = cookie.get("Bearer");
console.log(context.user.token);

  useEffect(() => {
    if (!context.user.token && getToken) {
      // إذا كان التوكن في الكوكيز، قم بتحديث الـ Context
      context.setUser({
        token: getToken,
        userDetails: null, // يمكنك جلب بيانات المستخدم هنا باستخدام التوكن إذا كنت بحاجة
      });
    }
  }, [getToken, context]);

  return context.user.userDetails ? (
    <Outlet />
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
  );
}

export default RequireAuth;
