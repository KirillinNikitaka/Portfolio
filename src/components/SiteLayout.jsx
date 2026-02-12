import React from "react";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import ProfileCard from "./ProfileCard";

export default function SiteLayout() {
  const location = useLocation();

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((element) => {
      element.classList.remove("is-visible");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <main id="main-content" className="layout container" role="main">
        <ProfileCard />

        <section className="content">
          <Outlet />
        </section>
      </main>
    </>
  );
}
