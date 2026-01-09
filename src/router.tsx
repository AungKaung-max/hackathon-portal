import {  Navigate, Route, Routes } from "react-router-dom";

import Home from "@/pages/home/home";

import { Layout } from "./layouts/layout";
import Session from "@/pages/sessions/session";
import GroupDetails from "./pages/groups/group-details";
import Groups from "./pages/groups/groups";
import Instructor from "./pages/instructors/instructors";

function Router() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sessions" element={<Session/>} />
        <Route path="/groups" element={<Groups />} />
        <Route path="/groups/:id" element={<GroupDetails />} />
        <Route path="/instructors" element={<Instructor />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default Router;
