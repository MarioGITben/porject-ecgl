// src/pages/admin_panel_page.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '../../components/admin_panel/sidebar'; // Adjust path as needed
import DashboardContent from '../../components/admin_panel/dashboard'; // Your dashboard component

// Import your new Application Review page
import ApplicationReviewPage from '../../components/admin_panel/application_review_page';
import ManageStudentRecordsPage from '../../components/admin_panel/manage_student';
// Import (or create) other placeholder page components
import AllStudentsPage from '../../components/admin_panel/all_students_page';
import CoursesProgramsPage from '../../components/admin_panel/course-currilum/course_program_page';
import SubjectsPage from '../../components/admin_panel/course-currilum/subjects';
import SectionsClassesPage from '../../components/admin_panel/course-currilum/sections_page';
import SchoolYearsSemestersPage from '../../components/admin_panel/course-currilum/semester_page';
import AddStudentsPage from '../../components/admin_panel/user-roles/add_students_page';
// import ManageStudentRecordsPage from '../../components/admin_panel/student_management/ManageStudentRecordsPage';
// ... you'll add more imports here for other pages

const AdminPanelPage = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto">
        <Routes>
          <Route path="dashboard" element={<DashboardContent />} />

          {/* Student Management Routes (for already enrolled/admitted students) */}
          {/* Note: "Enroll Student" functionality is now handled via application review */}
          <Route path="students" element={<AllStudentsPage />} />
          <Route path="students/records" element={<ManageStudentRecordsPage />} />

          {/* Application Management Routes - PRIMARY for reviewing enrollees */}
          {/* This page will handle accepting/rejecting/reviewing applications */}
          <Route path="application/reviews" element={<ApplicationReviewPage />} />
          {/* <Route path="applications/review" element={<ApplicationReviewPage />} /> Optional: more specific path */}
          {/* Add more specific routes for settings if they have distinct UIs */}


          {/* Course & Curriculum Routes - Placeholders */}
          <Route path="courses-programs/courses" element={<CoursesProgramsPage/>} />
          <Route path="courses-programs/subjects" element={<SubjectsPage/>} />
          <Route path="courses-programs/sections" element={<SectionsClassesPage/>} />
          <Route path="courses-programs/school-years" element={<SchoolYearsSemestersPage/>} />

          {/* Financials Routes - Placeholders */}
          <Route path="financials/fees" element={<div><h1 className="text-3xl font-bold mb-6">Manage Fees</h1><p>Content for managing fees...</p></div>} />

          {/* Reports & Analytics Routes - Placeholders */}
          <Route path="reports/enrollment" element={<div><h1 className="text-3xl font-bold mb-6">Enrollment Reports</h1><p>Content for enrollment reports...</p></div>} />

          {/* Users & Roles Routes - Placeholders */}
          <Route path="users/admin-users" element={<div><h1 className="text-3xl font-bold mb-6">Admin Users</h1><p>Content for managing admin users...</p></div>} />
          <Route path="users/add-students" element={<AddStudentsPage/>} />
          {/* Settings Routes - Placeholders */}
          <Route path="settings/general" element={<div><h1 className="text-3xl font-bold mb-6">General Settings</h1><p>Content for general system settings...</p></div>} />

          {/* Fallback/Default Route */}
          <Route path="*" element={<DashboardContent />} />
        </Routes>
      </main>
    </div>
  );
};

export default AdminPanelPage;