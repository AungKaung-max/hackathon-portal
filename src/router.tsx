import { Navigate, Route, Routes } from "react-router-dom";

import { Layout } from "@/layouts/layout";
import GroupDetails from "@/pages/groups/group-details";
import Groups from "@/pages/groups/groups";
import Home from "@/pages/home/home";
import Session from "@/pages/sessions/session";
import Instructor from "./pages/instructors/instructors";
import Students from "@/pages/students/students";
import Login from "@/components/login";
import { useEffect } from "react";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = localStorage.getItem("auth") === "true";

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function Router() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Home />} />
        <Route path="sessions" element={<Session />} />
        <Route path="groups" element={<Groups />} />
        <Route path="groups/:id" element={<GroupDetails />} />
        <Route path="instructors" element={<Instructor />} />
        <Route path="students" element={<Students />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default Router;
