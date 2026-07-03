import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';

/* =========================
   ADMIN PAGES
========================= */

import Dashboard from '../pages/admin/dashboard/Dashboard';

import Students from '../pages/admin/students/Students';

import StudentProfile from
'../pages/admin/students/StudentProfile';

import Applications from
'../pages/admin/applications/Applications';

import CounsellorStudentProfile from
'../pages/counsellor/students/CounsellorStudentProfile';

/* =========================
   COUNSELLOR PAGES
========================= */

import CounsellorDashboard from
'../pages/counsellor/dashboard/CounsellorDashboard';

import CounsellorStudents from
'../pages/counsellor/students/CounsellorStudents';

/* =========================
   RECEPTION PAGES
========================= */

import ReceptionDashboard from
'../pages/reception/dashboard/ReceptionDashboard';

/* =========================
   FINANCE PAGES
========================= */

import FinanceDashboard from
'../pages/finance/dashboard/FinanceDashboard';

/* =========================
   VISA PAGES
========================= */

import VisaDashboard from
'../pages/visa/dashboard/VisaDashboard';

/* =========================
   UNIVERSITY PAGES
========================= */

import Universities from
'../pages/universities/Universities';

/* =========================
   AUTH PAGES
========================= */

import Login from '../pages/auth/Login';

/* =========================
   ROUTES
========================= */

const AppRoutes = () => {

  return (

    <BrowserRouter>

      <Routes>

        {/* =========================
            ADMIN ROUTES
        ========================= */}

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/students"
          element={<Students />}
        />

        <Route
          path="/students/profile"
          element={<StudentProfile />}
        />

        <Route
          path="/applications"
          element={<Applications />}
        />

        <Route
          path="/universities"
          element={<Universities />}
        />

        <Route
          path="/finance"
          element={<FinanceDashboard />}
        />

        <Route
          path="/visa"
          element={<VisaDashboard />}
        />

        {/* =========================
            AUTH ROUTES
        ========================= */}

        <Route
          path="/login"
          element={<Login />}
        />

        {/* =========================
            RECEPTION ROUTES
        ========================= */}

        <Route
          path="/reception"
          element={<ReceptionDashboard />}
        />

        {/* =========================
            COUNSELLOR ROUTES
        ========================= */}

        <Route
          path="/counsellor-dashboard"
          element={<CounsellorDashboard />}
        />

        <Route
          path="/counsellor/students"
          element={<CounsellorStudents />}
        />

       <Route
          path="/counsellor/students/profile/:studentId"
          element={<CounsellorStudentProfile />}
        />

      </Routes>

    </BrowserRouter>
  );
};

export default AppRoutes;