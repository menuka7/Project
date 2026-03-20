import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import Courses from "../Pages/Courses";
import CourseDetails from "../Pages/CourseDetails";

import Login from "../Pages/Login";
import MyCourses from "../Pages/MyCourses";
import Register from "../Pages/Register";

import Profile from "../Pages/Profile";
import Blog from "../Pages/Blog";
import Jobs from "../Pages/Jobs";
import StudentDashboard from "../Pages/StudentDashboard";
import InstructorDashboard from "../Pages/InstructorDashboard";
import AdminDashboard from "../Pages/AdminDashboard";
import DemoClasses from "../Pages/DemoClasses";
import PaymentSuccess from "../Pages/PaymentSuccess";
import PaymentFailure from "../Pages/PaymentFailure";

function AppRoutes() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course-details/:id" element={<CourseDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/my-courses" element={<MyCourses />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/register" element={<Register />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/instructor-dashboard" element={<InstructorDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/demo-classes" element={<DemoClasses />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/payment-failure" element={<PaymentFailure />} />
      </Routes>
    </div>
  );
}

export default AppRoutes;
