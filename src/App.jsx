import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import SiteLayout from "./components/SiteLayout";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route
          path="/projects/storycraft"
          element={<ProjectDetailPage title="storycraft" />}
        />
        <Route
          path="/projects/yandexteam"
          element={<ProjectDetailPage title="yandexteam" />}
        />
        <Route
          path="/projects/yandexmusic"
          element={<ProjectDetailPage title="yandexmusic" />}
        />
        <Route path="/projects/grado" element={<ProjectDetailPage title="grado" />} />
        <Route path="/projects/copp" element={<ProjectDetailPage title="copp" />} />
        <Route path="/projects/comet" element={<ProjectDetailPage title="comet" />} />
        <Route path="/projects/indock" element={<ProjectDetailPage title="indock" />} />
        <Route path="/projects/trash" element={<ProjectDetailPage title="trash" />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
