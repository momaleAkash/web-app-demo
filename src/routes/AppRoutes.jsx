import { lazy } from "react";

const Home = lazy(() => import("../pages/Home"));
const About = lazy(() => import("../pages/About"));
const SpokenEnglish = lazy(() => import("../pages/SpokenEnglish"));
const IELTS = lazy(() => import("../pages/IELTS"));
const Contact = lazy(() => import("../pages/Contact"));
const PrivacyPolicy = lazy(() => import("../pages/PrivacyPolicy"));
const Terms = lazy(() => import("../pages/Terms"));
const Disclaimer = lazy(() => import("../pages/Disclaimer"));

const AppRoutes = [
  { path: "/", element: Home },
  { path: "/about", element: About },
  { path: "/spoken-english", element: SpokenEnglish },
  { path: "/ielts", element: IELTS },
  { path: "/contact", element: Contact },
  { path: "/privacy-policy", element: PrivacyPolicy },
  { path: "/terms", element: Terms },
  { path: "/disclaimer", element: Disclaimer },
];

export default AppRoutes;
