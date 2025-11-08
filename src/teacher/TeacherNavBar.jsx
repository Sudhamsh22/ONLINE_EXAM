import React from "react";
import { Link, Routes, Route, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../contextapi/AuthContext";
import "../shared/Sidebar.css"; // Use the shared CSS file

// Import Teacher components
import TeacherDashboard from "./TeacherDashBoard";
import ExamSchedule from "./ExamSchedule";
import StudentExamResult from "./StudentExamResult";
import StudentRegistration from "./StudentRegistration";
import TeacherProfile from "./TeacherProfile";
import UpcomingExams from "./UpcomingExams";
import ViewAllStudents from "./ViewAllStudents";

export default function TeacherNavBar() {
  const navigate = useNavigate();
  const { setIsTeacherLoggedIn } = useAuth();

  const handleLogout = () => {
    setIsTeacherLoggedIn(false);
    navigate("/");
  };

  return (
    <div className="layout">
      {/* Sidebar Navigation */}
      <div className="sidebar">
        <div className="sidebar-header">
          <Link to="/teacherdashboard" className="sidebar-brand">
            Teacher Portal
          </Link>
        </div>
        <ul className="sidebar-nav">
          <li>
            <Link to="/teacherdashboard" className="sidebar-link">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/exam-schedule" className="sidebar-link">
              Exam Schedule
            </Link>
          </li>
          <li>
            <Link to="/upcoming-exams" className="sidebar-link">
              Upcoming Exams
            </Link>
          </li>
          <li>
            <Link to="/student-registration" className="sidebar-link">
              Add Student
            </Link>
          </li>
          <li>
            <Link to="/student-results" className="sidebar-link">
              Student Results
            </Link>
          </li>
          <li>
            <Link to="/view-students" className="sidebar-link">
              All Students
            </Link>
          </li>
          <li>
            <Link to="/teacher-profile" className="sidebar-link">
              Profile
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
          <Route path="/teacherdashboard" element={<TeacherDashboard />} />
          <Route path="/exam-schedule" element={<ExamSchedule />} />
          <Route path="/upcoming-exams" element={<UpcomingExams />} />
          <Route path="/student-registration" element={<StudentRegistration />} />
          <Route path="/student-results" element={<StudentExamResult />} />
          <Route path="/view-students" element={<ViewAllStudents />} />
          <Route path="/teacher-profile" element={<TeacherProfile />} />
        </Routes>
      </div>
    </div>
  );
}
