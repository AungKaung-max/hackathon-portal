import { MemoryRouter, Route, Routes } from "react-router-dom";

import Home from "@/pages/home/home";

import { Layout } from "./layouts/layout";

function Router() {
  return (
   <Routes>
      <Route element={<Layout/>}>
        <Route path="/" element={<Home />} />
      
      </Route>
      {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
    </Routes>
  );
}

export default Router;
