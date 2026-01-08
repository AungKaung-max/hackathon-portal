import {  Navigate, Route, Routes } from "react-router-dom";

import Home from "@/pages/home/home";

import { Layout } from "./layouts/layout";
import Session from "@/pages/home/session";

function Router() {
  return (
   <Routes>
      <Route element={<Layout/>}>
        <Route path="/" element={<Home />} />
        <Route path="/sessions" element={<Session/>} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default Router;
