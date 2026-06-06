import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

export function usePageTracking() {
  const location = useLocation();

  useEffect(() => {
    if (!GA_ID || typeof window === "undefined") {
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      function gtag() {
        window.dataLayer.push(arguments);
      };

    if (!document.querySelector(`script[data-ga="${GA_ID}"]`)) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      script.dataset.ga = GA_ID;
      document.head.appendChild(script);

      window.gtag("js", new Date());
      window.gtag("config", GA_ID);
    }

    window.gtag("config", GA_ID, {
      page_path: `${location.pathname}${location.search}`,
    });
  }, [location]);
}
