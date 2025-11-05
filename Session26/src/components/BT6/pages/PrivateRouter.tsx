import { Navigate, Outlet } from "react-router-dom";

const PrivateRouter = () => {
  const isAuth = localStorage.getItem("isAuth") === "true";
  return isAuth ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRouter;
