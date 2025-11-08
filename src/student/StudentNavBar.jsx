import React from "react";
import { Link, Routes, Route, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../contextapi/AuthContext";
import "../shared/Sidebar.css"; // Use the shared CSS file

// Import student pages
import StudentProfile from "./StudentProfile";
import ExamResults from "./ExamResults";
import OngoingExams from "./OngoingExams";
import ViewUpcomingExams from "./ViewUpcomingExams";
import StudentLogin from "./StudentLogin";

export default function StudentNavBar() {
  const navigate = useNavigate();
  const { setIsStudentLoggedIn } = useAuth();

  const handleLogout = () => {
    setIsStudentLoggedIn(false);
    navigate("/");
  };

  return (
    <div className="layout">
      {/* Sidebar Navigation */}
      <div className="sidebar">
        <div className="sidebar-header">
          <Link to="/studentdashboard" className="sidebar-brand">
            Student Portal
          </Link>
        </div>
        <ul className="sidebar-nav">
          <li>
            <Link to="/studentdashboard" className="sidebar-link">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/ongoing-exams" className="sidebar-link">
              Ongoing Exams
            </Link>
          </li>
          <li>
            <Link to="/exam-results" className="sidebar-link">
              Exam Results
            </Link>
          </li>
          <li>
            <Link to="/upcoming-exams" className="sidebar-link">
              Upcoming Exams
            </Link>
          </li>
          <li>
            <Link to="/student-profile" className="sidebar-link">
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
          <Route path="/studentdashboard" element={<OngoingExams />} />
          <Route path="/ongoing-exams" element={<OngoingExams />} />
          <Route path="/exam-results" element={<ExamResults />} />
          <Route path="/upcoming-exams" element={<ViewUpcomingExams />} />
          <Route path="/student-profile" element={<StudentProfile />} />
          <Route path="/student-login" element={<StudentLogin />} />
        </Routes>
      </div>
    </div>
  );
}
