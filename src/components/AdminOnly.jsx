import { Navigate, Outlet } from "react-router-dom";

export const AdminOnly = () => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));


    if (loggedUser && loggedUser.role === "admin") {
        return <Outlet />;
    } 


    return <Navigate to="/dashboard" />;
}