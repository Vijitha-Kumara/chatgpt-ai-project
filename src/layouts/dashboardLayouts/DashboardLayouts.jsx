import React from "react";
import "./dashboardLayouts.css";
import { useAuth } from "@clerk/react";
import { useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import ChatList from "../../components/chatList/ChatList";

const DashboardLayouts = () => {
  const { isLoaded, isSignedIn, userId, sessionId, getToken } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoaded && !userId) {
      navigate("/sign-in");
    }
  }, [isLoaded, userId, navigate]);

  if (!isLoaded) return "Loading...";

  return (
    <div className="dashboardLayout">
      <div className="menu"><ChatList/></div>
      <div className="content">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayouts;
