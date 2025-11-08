import React from "react";
import { Link, Routes, Route, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../contextapi/AuthContext";
import "../shared/Sidebar.css"; // Use the shared CSS file

// Import Admin components
import AdminDashBoard from "./AdminDashBoard";
import AddCourse from "./AddCourse";
import UpdateCourse from "./UpdateCourse";
import ViewCourses from "./ViewCourses";
import AddTeacher from "./AddTeacher";
import ViewTeachers from "./ViewTeachers";
import ViewStudents from "./ViewStudents";
import ViewExams from "./ViewExams";
import ViewExamResults from "./ViewExamResults";
import AdminLogin from "./AdminLogin";

export default function AdminNavBar() {
  const navigate = useNavigate();
  const { setIsAdminLoggedIn } = useAuth();

  const handleLogout = (e) => {
    e.preventDefault();
    sessionStorage.clear();
    setIsAdminLoggedIn(false);
    navigate("/");
  };

  return (
    <div className="layout">
      {/* Sidebar Navigation */}
      <div className="sidebar">
        <div className="sidebar-header">
          <Link to="/admin/dashboard" className="sidebar-brand">
            Admin Panel
          </Link>
        </div>
        <ul className="sidebar-nav">
          <li>
            <Link to="/admin/dashboard" className="sidebar-link">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/admin/courses" className="sidebar-link">
              Courses
            </Link>
          </li>
          <li>
            <Link to="/admin/add-course" className="sidebar-link">
              Add Course
            </Link>
          </li>
          <li>
            <Link to="/admin/teachers" className="sidebar-link">
              Teachers
            </Link>
          </li>
          <li>
            <Link to="/admin/add-teacher" className="sidebar-link">
              Add Teacher
            </Link>
          </li>
          <li>
            <Link to="/admin/students" className="sidebar-link">
              Students
            </Link>
          </li>
          <li>
            <Link to="/admin/exams" className="sidebar-link">
              Exams
            </Link>
          </li>
          <li>
            <Link to="/admin/results" className="sidebar-link">
              Results
            </Link>
          </li>
        </ul>
        <div className="sidebar-footer">
          <button className="btn btn-danger w-100" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <Routes>
          <Route path="/admin/dashboard" element={<AdminDashBoard />} />
          <Route path="/admin/add-course" element={<AddCourse />} />
          <Route path="/admin/update-course/:id" element={<UpdateCourse />} />
          <Route path="/admin/courses" element={<ViewCourses />} />
          <Route path="/admin/add-teacher" element={<AddTeacher />} />
          <Route path="/admin/teachers" element={<ViewTeachers />} />
          <Route path="/admin/students" element={<ViewStudents />} />
          <Route path="/admin/exams" element={<ViewExams />} />
          <Route path="/admin/results" element={<ViewExamResults />} />
          <Route path="/admin/login" element={<AdminLogin />} />
        </Routes>
      </div>
    </div>
  );
}
