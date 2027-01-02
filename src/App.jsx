import { lazy, Suspense } from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { LanguageContextProvider } from "./contexts/LanguageContext"
import { PageContextProvider } from "./contexts/PageContext"
import LanguageGuard from "./components/LanguageGuard"
import DefaultLayout from "./layouts/DefaultLayout"

// Caricamento immediato per la Home, lazy per le altre pagine
import HomePage from "./pages/HomePage"
import Loader from "./components/Loader"
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"))
const SingleProjectPage = lazy(() => import("./pages/SingleProjectPage"))
const WhatIBuildPage = lazy(() => import("./pages/WhatIBuildPage"))
const AboutPage = lazy(() => import("./pages/AboutPage"))
const ContactPage = lazy(() => import("./pages/ContactPage"))
const Page404 = lazy(() => import("./pages/Page404"))

function App() {
  return (
    <LanguageContextProvider>
      <PageContextProvider>
        <BrowserRouter>
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route index element={<Navigate to="/it" replace />} />
              <Route path="/:lang" element={<LanguageGuard />}>
                <Route element={<DefaultLayout />}>
                  <Route index element={<HomePage />} />
                  <Route path="projects" element={<ProjectsPage />} />
                  <Route path="projects/:projectSlug" element={<SingleProjectPage />} />
                  <Route path="solutions" element={<WhatIBuildPage />} />
                  <Route path="about" element={<AboutPage />} />
                  <Route path="contact" element={<ContactPage />} />
                </Route>
              </Route>
              <Route path="*" element={<Page404 />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </PageContextProvider>
    </LanguageContextProvider>
  )
}

export default App