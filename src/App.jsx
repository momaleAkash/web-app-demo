import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import AppRoutes from "./routes/AppRoutes";
import { usePageTracking } from "./hooks/usePageTracking";

function App() {
  usePageTracking();

  return (
    <div className="app-shell">
      <Navbar />
      <Suspense fallback={<div className="page-loader">Loading experience...</div>}>
        <main>
          <Routes>
            {AppRoutes.map(({ path, element: Element }) => (
              <Route key={path} path={path} element={<Element />} />
            ))}
          </Routes>
        </main>
      </Suspense>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
