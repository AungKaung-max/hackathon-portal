import { Navigate, Route, Routes } from "react-router-dom";

import { Layout } from "@/layouts/layout";
import GroupDetails from "@/pages/groups/group-details";
import Groups from "@/pages/groups/groups";
import Home from "@/pages/home/home";
import Session from "@/pages/sessions/session";
import Students from "@/pages/students/students";

import Instructor from "./pages/instructors/instructors";

function Router() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sessions" element={<Session />} />
        <Route path="/groups" element={<Groups />} />
        <Route path="/groups/:id" element={<GroupDetails />} />
        <Route path="/instructors" element={<Instructor />} />

        <Route path="/students" element={<Students />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default Router;
