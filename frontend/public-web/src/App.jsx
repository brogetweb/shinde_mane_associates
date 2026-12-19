
import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import WhatsAppButton from "./components/common/WhatsAppButton";
import DisclaimerModal from "./components/common/DisclaimerModal";
import Preloader from "./components/common/PreLoader";



function App() {

   const location = useLocation();

  useEffect(() => {
    const elements = document.querySelectorAll(
      "[data-reveal], [data-reveal-heading], [data-reveal-stagger]",
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("is-revealed");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px",
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <>
  <DisclaimerModal />
  <Preloader/>
      <Navbar />
       <main>
        <AppRoutes />
      </main>
      <Footer />
  <WhatsAppButton />
    </>
  );
}

export default App;