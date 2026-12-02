import { Routes, Route } from "react-router";
import { SharedLayout } from "@/shared/components/SharedLayout";
import ProjectListing from "./pages/ProjectListing";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <SharedLayout siteName="projects" currentPath="projects.jandexter.me">
      <Routes>
        <Route path="/" element={<ProjectListing />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </SharedLayout>
  );
}
