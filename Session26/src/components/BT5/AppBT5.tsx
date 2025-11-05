import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Account from "./pages/Account";
import PrivateRouter from "./pages/PrivateRouter";

const AppBT5 = () => {
  const isAuth = false;
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<PrivateRouter isAuth={isAuth} />}>
        <Route path="/account" element={<Account />} />
      </Route>
    </Routes>
  );
};

export default AppBT5;
