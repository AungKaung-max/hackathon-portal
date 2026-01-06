import { MemoryRouter, Route, Routes } from "react-router-dom";

import Home from "@/pages/home/home";

function Router() {
  return (
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </MemoryRouter>
  );
}

export default Router;
