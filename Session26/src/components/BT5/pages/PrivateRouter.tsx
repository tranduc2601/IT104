import { Navigate, Outlet } from "react-router-dom";

type Props = {
  isAuth: boolean;
};

const PrivateRouter = ({ isAuth }: Props) => {
  return isAuth ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRouter;
