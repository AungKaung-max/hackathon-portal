import { MemoryRouter, Route, Routes } from "react-router-dom";

import Home from "@/pages/home/home";

import { Layout } from "./layouts/layout";

function Router() {
  return (
    <MemoryRouter>
      <Routes>
        <Route element={<Layout />}>

          <Route path="/" element={<Home />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

export default Router;
