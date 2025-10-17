import { Outlet, Route, Routes } from "react-router-dom";
import SideBar from "../Components/SideBar";
import TobBar from "../Components/TobBar";
import { useContext } from "react";
import { User } from "../context/Context";


function Dashboard() {
  let {user} = useContext(User);
  console.log(user);
  
  return (
    <div>
      <TobBar />
      <div style={{ display: "flex" }}>
        <SideBar />
        <Outlet />
      </div>
    </div>
  );
}
export default Dashboard;
