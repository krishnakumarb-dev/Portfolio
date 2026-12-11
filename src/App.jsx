import { Routes, Route } from "react-router-dom";

import Layout from "./components/layout/Layout";
import ProjectDetails from "./components/pages/ProjectDetails";
import NotFound from "./components/pages/NotFound";

function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Layout />}
      />

      <Route
        path="/projects/:slug"
        element={<ProjectDetails />}
      />

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  );
}

export default App;