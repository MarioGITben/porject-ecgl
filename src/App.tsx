
import Landingpage from './pages/landingpage'
import Academic_paage from './pages/academic_paage';
import Contact_page from './pages/contact_page';
import Admission_page from './pages/admission_page';
import CollegeEnrollmentPage from './pages/collge_enrollment_page';
import StudentPortalPage from './pages/student_portal_page';
import StudentPage from './pages/student/student_panel';
import AdminPage from './pages/admin/admin_panel_page';
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landingpage />} />
          {/* <Route path="/about-us" element={<AboutUs />} /> */}
          <Route path="/academics" element={<Academic_paage />} />
          <Route path="/admissions/requirements" element={<Admission_page />} />
          <Route path="/contact-us" element={<Contact_page />} />
          <Route path="/admissions/college-enrollment" element={<CollegeEnrollmentPage />} />
          <Route path="/student-portal" element={<StudentPortalPage />} />

          {/** STUDENT PANEL **/}
          <Route path="/student/enrollment" element={<StudentPage/>}></Route>

          {/* ADMIN PANEL */}
          <Route path="/admin/*" element={<AdminPage/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
