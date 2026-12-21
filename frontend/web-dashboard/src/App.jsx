
// // // import {
// // //   BrowserRouter,
// // //   Routes,
// // //   Route,
// // //   Navigate,
// // //   useParams,
// // // } from 'react-router-dom';

// // // import Login from './pages/Login';
// // // import Dashboard from './pages/Dashboard';

// // // import DashboardLayout from './layouts/DashboardLayout';
// // // import ContentManagement from './pages/ContentManagement';

// // // import { isAuthenticated } from './services/auth';

// // // function ProtectedRoute({ children }) {
// // //   return isAuthenticated()
// // //     ? children
// // //     : <Navigate to="/login" replace />;
// // // }

// // // function ContentPage() {
// // //   const { section } = useParams();

// // //   return <ContentManagement section={section} />;
// // // }

// // // function AdminRoutes() {
// // //   return (
// // //     <Routes>

// // //       <Route path="/login" element={<Login />} />

// // //       <Route
// // //         element={
// // //           <ProtectedRoute>
// // //             <DashboardLayout />
// // //           </ProtectedRoute>
// // //         }
// // //       >

// // //         <Route index element={<Dashboard />} />

// // //         <Route
// // //           path="/content/:section"
// // //           element={<ContentPage />}
// // //         />

// // //       </Route>

// // //       <Route path="*" element={<Navigate to="/" replace />} />

// // //     </Routes>
// // //   );
// // // }

// // // export default function App() {
// // //   return (
// // //     <BrowserRouter>
// // //       <AdminRoutes />
// // //     </BrowserRouter>
// // //   );
// // // }



// // import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// // import DashboardLayout from "./layouts/DashboardLayout";
// // import Dashboard from "./pages/Dashboard";
// // import ContentManagement from "./pages/ContentManagement";

// // function App() {
// //   return (
// //     <BrowserRouter>
// //       <Routes>
// //         <Route element={<DashboardLayout />}>
// //           {/* Dashboard */}
// //           <Route path="/" element={<Dashboard />} />

// //           {/* Content Management Pages */}
// //           <Route
// //             path="/content/practice-areas"
// //             element={
// //               <ContentManagement
// //                 section="practice-area"
// //                 title="Practice Areas"
// //               />
// //             }
// //           />

// //           <Route
// //             path="/content/expertise"
// //             element={
// //               <ContentManagement
// //                 section="expertise"
// //                 title="Areas of Expertise"
// //               />
// //             }
// //           />

// //           <Route
// //             path="/content/team"
// //             element={
// //               <ContentManagement
// //                 section="team"
// //                 title="Our Team"
// //               />
// //             }
// //           />

// //           <Route
// //             path="/content/about"
// //             element={
// //               <ContentManagement
// //                 section="about"
// //                 title="About Us"
// //               />
// //             }
// //           />

// //           <Route
// //             path="/content/blogs"
// //             element={
// //               <ContentManagement
// //                 section="blog"
// //                 title="Blogs & News"
// //               />
// //             }
// //           />

// //           <Route
// //             path="/content/achievements"
// //             element={
// //               <ContentManagement
// //                 section="achievements"
// //                 title="Achievements"
// //               />
// //             }
// //           />

// //           <Route
// //             path="/content/office"
// //             element={
// //               <ContentManagement
// //                 section="office"
// //                 title="Office Information"
// //               />
// //             }
// //           />

// //           {/* Unknown routes */}
// //           <Route path="*" element={<Navigate to="/" replace />} />
// //         </Route>
// //       </Routes>
// //     </BrowserRouter>
// //   );
// // }

// // export default App;



// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";

// import Login from "./pages/Login";
// import DashboardLayout from "./layouts/DashboardLayout";
// import Dashboard from "./pages/Dashboard";
// import ContentManagement from "./pages/ContentManagement";
// import Statistics from "./pages/Statistics";

// import { isAuthenticated } from "./services/auth";

// // Protect dashboard pages
// function ProtectedRoute({ children }) {
//   return isAuthenticated() ? (
//     children
//   ) : (
//     <Navigate to="/login" replace />
//   );
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>

//         {/* Public Login Page */}
//         <Route path="/login" element={<Login />} />

//         {/* Protected Dashboard Pages */}
//         <Route
//           element={
//             <ProtectedRoute>
//               <DashboardLayout />
//             </ProtectedRoute>
//           }
//         >
//           {/* Dashboard */}
//           <Route path="/" element={<Dashboard />} />

//           {/* Statistics */}
// <Route
//   path="/statistics"
//   element={<Statistics />}
// />
//           {/* Practice Areas */}
//           <Route
//             path="/content/practice-areas"
//             element={
//               <ContentManagement
//                 section="practice-area"
//                 title="Practice Areas"
//               />
//             }
//           />

//           {/* Expertise */}
//           <Route
//             path="/content/expertise"
//             element={
//               <ContentManagement
//                 section="expertise"
//                 title="Areas of Expertise"
//               />
//             }
//           />
// <Route path="/content/courts" 
// element={
//               <ContentManagement
//                 section="courts"
//                 title="Courts"
//               />
//             }
//             />
//           {/* Team */}
//           <Route
//             path="/content/team"
//             element={
//               <ContentManagement
//                 section="team"
//                 title="Our Team"
//               />
//             }
//           />

//           {/* About */}
//           <Route
//             path="/content/about"
//             element={
//               <ContentManagement
//                 section="about"
//                 title="About Us"
//               />
//             }
//           />

//           {/* Blogs */}
//           <Route
//             path="/content/blogs"
//             element={
//               <ContentManagement
//                 section="blog"
//                 title="Blogs & News"
//               />
//             }
//           />

//           <Route
//   path="/content/media-events"
//   element={
//     <ContentManagement
//       section="media-event"
//       title="Media & Events"
//     />
//   }
// />

// <Route
//   path="/content/testimonials"
//   element={
//     <ContentManagement
//       section="testimonial"
//       title="Testimonials"
//     />
//   }
// />
// <Route
//   path="/content/panel-advocates"
//  element={
//               <ContentManagement
//                 section="panel"
//                 title="Panel Advocates"
//               />
//             }
// />
//           {/* Achievements */}
//           <Route
//             path="/content/achievements"
//             element={
//               <ContentManagement
//                 section="achievements"
//                 title="Achievements"
//               />
//             }
//           />

          
// <Route
//   path="/content/case-statistics"
//   element={
//     <ContentManagement
//       section="case-statistics"
//       title="Case Statistics"
//     />
//   }
// />


//           {/* Office */}
//           <Route
//             path="/content/office"
//             element={
//               <ContentManagement
//                 section="office"
//                 title="Office Information"
//               />
//             }
//           />
//         </Route>

//         {/* Unknown Routes */}
//         <Route path="*" element={<Navigate to="/" replace />} />

//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


// for deafult login page 
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Pages
import Login from "./pages/Login";
import ResetPassword from "./pages/ResetPassword";

import Dashboard from "./pages/Dashboard";
import ContentManagement from "./pages/ContentManagement";
import Statistics from "./pages/Statistics";
import ChangePassword from "./pages/ChangePassword";

// Layout
import DashboardLayout from "./layouts/DashboardLayout";

// Authentication
import { isAuthenticated } from "./services/auth";

// ==========================================
// PROTECTED ROUTE
// ==========================================

function ProtectedRoute({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// ==========================================
// PUBLIC ROUTE
// ==========================================

function PublicRoute({ children }) {
  if (isAuthenticated()) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

// ==========================================
// APP
// ==========================================

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ==================================
            PUBLIC ROUTES
        ================================== */}

        {/* Default page */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* Login */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        {/* Reset Password */}
        <Route
          path="/reset-password"
          element={<ResetPassword />}
        />

        {/* ==================================
            PROTECTED DASHBOARD ROUTES
        ================================== */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >

          {/* Dashboard Home */}
          <Route
            index
            element={<Dashboard />}
          />

          {/* Statistics */}
          <Route
            path="statistics"
            element={<Statistics />}
          />

          {/* Practice Areas */}
          <Route
            path="content/practice-areas"
            element={
              <ContentManagement
                section="practice-area"
                title="Practice Areas"
              />
            }
          />

          {/* Areas of Expertise */}
          <Route
            path="content/expertise"
            element={
              <ContentManagement
                section="expertise"
                title="Areas of Expertise"
              />
            }
          />

          {/* Courts */}
          <Route
            path="content/courts"
            element={
              <ContentManagement
                section="courts"
                title="Courts"
              />
            }
          />

          {/* Team */}
          <Route
            path="content/team"
            element={
              <ContentManagement
                section="team"
                title="Our Team"
              />
            }
          />

          {/* About Us */}
          <Route
            path="content/about"
            element={
              <ContentManagement
                section="about"
                title="About Us"
              />
            }
          />

          {/* Blogs */}
          <Route
            path="content/blogs"
            element={
              <ContentManagement
                section="blog"
                title="Blogs & News"
              />
            }
          />

          {/* Media and Events */}
          <Route
            path="content/media-events"
            element={
              <ContentManagement
                section="media-event"
                title="Media & Events"
              />
            }
          />

          {/* Testimonials */}
          <Route
            path="content/testimonials"
            element={
              <ContentManagement
                section="testimonial"
                title="Testimonials"
              />
            }
          />

          {/* Panel Advocates */}
          <Route
            path="content/panel-advocates"
            element={
              <ContentManagement
                section="panel"
                title="Panel Advocates"
              />
            }
          />

          {/* Achievements */}
          <Route
            path="content/achievements"
            element={
              <ContentManagement
                section="achievements"
                title="Achievements"
              />
            }
          />

          {/* Case Statistics */}
          <Route
            path="content/case-statistics"
            element={
              <ContentManagement
                section="case-statistics"
                title="Case Statistics"
              />
            }
          />

          {/* Office Information */}
          <Route
            path="content/office"
            element={
              <ContentManagement
                section="office"
                title="Office Information"
              />
            }
          />

          {/* Change Password */}
          <Route
            path="change-password"
            element={<ChangePassword />}
          />

        </Route>

        {/* ==================================
            UNKNOWN ROUTES
        ================================== */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;