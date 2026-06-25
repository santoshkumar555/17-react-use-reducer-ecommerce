import { Navigate } from "react-router-dom";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const PrivateRoute = () => {
    const token = sessionStorage.getItem("authToken");
    return token ? <><Navbar/><Outlet /></> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
