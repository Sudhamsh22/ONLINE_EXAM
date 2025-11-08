import React from "react";
import { Link } from "react-router-dom";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import SchoolIcon from "@mui/icons-material/School";
import "./Login.css";

const Login = () => {
  return (
    <div className="login-page">
      <h2 className="login-title">Choose Login Type</h2>
      <div className="login-options">
        <Link to="/admin-login" className="login-btn admin-btn">
          <AdminPanelSettingsIcon />
          Admin Login
        </Link>

        <Link to="/teacher-login" className="login-btn teacher-btn">
          <MenuBookIcon />
          Teacher Login
        </Link>

        <Link to="/student-login" className="login-btn student-btn">
          <SchoolIcon />
          Student Login
        </Link>
      </div>
    </div>
  );
};

export default Login;
