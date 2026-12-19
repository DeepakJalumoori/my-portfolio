import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router";
import { DossierShell } from "@/components/layout/DossierShell";
import { Header } from "@/components/layout/Header";
import { CommandDock } from "@/components/layout/CommandDock";
import { Footer } from "@/components/layout/Footer";
import { QuickMessageDialog } from "@/components/sections/QuickMessageDialog";
import { HomePage } from "@/pages/HomePage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { ProjectDetailPage } from "@/pages/ProjectDetailPage";
import { ContactPage } from "@/pages/ContactPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [quickMessageOpen, setQuickMessageOpen] = useState(false);

  return (
    <>
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[8px] focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-[12px] focus:text-canvas"
      >
        Skip to content
      </a>

      <Header onOpenCommand={() => setCommandOpen(true)} />

      <DossierShell>
        <main id="main">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage onOpenQuickMessage={() => setQuickMessageOpen(true)} />
              }
            />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route
              path="*"
              element={
                <HomePage onOpenQuickMessage={() => setQuickMessageOpen(true)} />
              }
            />
          </Routes>
        </main>
        <Footer />
      </DossierShell>

      <CommandDock
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onOpenQuickMessage={() => setQuickMessageOpen(true)}
      />

      <QuickMessageDialog
        open={quickMessageOpen}
        onClose={() => setQuickMessageOpen(false)}
      />
    </>
  );
}

export default App;

