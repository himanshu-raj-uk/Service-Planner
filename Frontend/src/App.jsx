import React, { Suspense, lazy, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Layout from "./Components/Layout/Layout";
import ThemeToggle from "./Components/Layout/ThemeToggle";
import LoadingSpinner from "./Components/Common/LoadingSpinner";
import { ErrorBoundary, OfflineBanner } from "./Components/Common/NetworkErrorBoundary";

// Home is imported normally (NOT lazy) so the landing page renders as soon as
// the main bundle loads, with no extra network round trip.
import Home from "./Components/Home/Home";

// Page loaders. Keeping the loader functions lets us preload the chunks
// in the background, so clicking a page doesn't wait on a download.
const loadRegister = () => import("./Components/Pages/RegisterPage");
const loadLogin = () => import("./Components/Pages/LoginPage");
const loadVerifyOTP = () => import("./Components/Pages/VerifyOTP");
const loadForgotPassword = () => import("./Components/Pages/ForgotPage");
const loadProfilePage = () => import("./Components/Pages/ProfilePage");
const loadDashboard = () => import("./Components/Pages/Dashboard");
const loadChangePassword = () => import("./Components/Pages/ChangePassword");
const loadResetPassword = () => import("./Components/Pages/ResetPassword");
const loadResendOtp = () => import("./Components/Pages/ResendOtp");
const loadTour = () => import("./Components/Pages/Tour");
const loadBirthday = () => import("./Components/Pages/Birthday");
const loadEvent = () => import("./Components/Pages/Event");
const loadCorporateParty = () => import("./Components/Pages/CorporateParty");
const loadNotification = () => import("./Components/Pages/Notification");
const loadAbout = () => import("./Components/Pages/AboutUs");
const loadPrivacyPolicy = () => import("./Components/Pages/PrivacyPolicy");
const loadTermCondition = () => import("./Components/Pages/TermCondition");
const loadHelpdesk = () => import("./CustomerServices/HelpDesk");

// Lazy Loaded Pages
const Register = lazy(loadRegister);
const Login = lazy(loadLogin);
const VerifyOTP = lazy(loadVerifyOTP);
const ForgotPassword = lazy(loadForgotPassword);
const ProfilePage = lazy(loadProfilePage);
const Dashboard = lazy(loadDashboard);
const ChangePassword = lazy(loadChangePassword);
const ResetPassword = lazy(loadResetPassword);
const ResendOtp = lazy(loadResendOtp);
const Tour = lazy(loadTour);
const Birthday = lazy(loadBirthday);
const Event = lazy(loadEvent);
const CorporateParty = lazy(loadCorporateParty);
const Notification = lazy(loadNotification);
const About = lazy(loadAbout);
const PrivacyPolicy = lazy(loadPrivacyPolicy);
const TermCondition = lazy(loadTermCondition);
const Helpdesk = lazy(loadHelpdesk);

// Pages users are most likely to open next, in priority order.
const PRELOAD_LOADERS = [
  loadTour,
  loadBirthday,
  loadEvent,
  loadHelpdesk,
  loadLogin,
  loadRegister,
  loadProfilePage,
  loadNotification,
  loadCorporateParty,
];

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("userToken");
  if (!token) return <Navigate to="/login" replace />;
  return children;
};

const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("userToken");
  if (token) return <Navigate to="/" replace />;
  return children;
};

function App() {
  // After the first paint, quietly download the other page chunks one by one
  // while the browser is idle. Skipped on data-saver / very slow connections.
  useEffect(() => {
    const connection = navigator.connection;

    if (
      connection?.saveData ||
      /(^|-)2g$/.test(connection?.effectiveType || "")
    ) {
      return undefined;
    }

    let cancelled = false;
    let handle = 0;
    let index = 0;

    const schedule = (fn) => {
      if ("requestIdleCallback" in window) {
        handle = window.requestIdleCallback(fn, { timeout: 4000 });
      } else {
        handle = window.setTimeout(fn, 1500);
      }
    };

    const next = () => {
      if (cancelled || index >= PRELOAD_LOADERS.length) return;

      PRELOAD_LOADERS[index]().catch(() => { });
      index += 1;

      schedule(next);
    };

    // Wait for the page to finish loading before starting.
    const start = () => schedule(next);

    if (document.readyState === "complete") {
      start();
    } else {
      window.addEventListener("load", start, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", start);

      if ("cancelIdleCallback" in window) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
    };
  }, []);

  return (
    <ErrorBoundary>
      {/* Top Banner when user loses connection */}
      <OfflineBanner />

      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            minWidth: "300px",
            maxWidth: "calc(100vw - 32px)",
            padding: "12px 16px",
            borderRadius: "16px",
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            boxShadow: "0 18px 45px rgba(15, 23, 42, 0.14)",
          },
        }}
      />

      <ThemeToggle />

      {/* Shows LoadingSpinner while fetching page chunks */}
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route
            path="/"
            element={
              <Layout>
                <Home />
              </Layout>
            }
          />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          <Route path="/verify-otp" element={<PublicRoute><VerifyOTP /></PublicRoute>} />
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/notification" element={<ProtectedRoute><Notification /></ProtectedRoute>} />
          <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />
          <Route path="/tour" element={<ProtectedRoute><Tour /></ProtectedRoute>} />
          <Route path="/tour/:tripId" element={<ProtectedRoute><Tour /></ProtectedRoute>} />
          <Route path="/birthday" element={<ProtectedRoute><Birthday /></ProtectedRoute>} />
          <Route path="/birthday/:birthdayId" element={<ProtectedRoute><Birthday /></ProtectedRoute>} />
          <Route path="/event" element={<ProtectedRoute><Event /></ProtectedRoute>} />
          <Route path="/event/:eventId" element={<ProtectedRoute><Event /></ProtectedRoute>} />
          <Route path="/corporate" element={<ProtectedRoute><CorporateParty /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/change-password" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />
          <Route path="/reset-password" element={<PublicRoute><ResetPassword /></PublicRoute>} />
          <Route path="/resend-otp" element={<PublicRoute><ResendOtp /></PublicRoute>} />
          <Route path="/support" element={<PublicRoute><Helpdesk /></PublicRoute>} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermCondition />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;