import { ArrowDown, ArrowUpRight, Code2, Cpu, Layers } from "lucide-react";
import { useEffect } from "react";
import { useReveal } from "../hooks/useReveal";
import "./Hero.css";

function Hero() {
  useEffect(() => {
    const glow = document.querySelector(".glow");
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      if (glow) {
        glow.style.left = `${clientX}px`;
        glow.style.top = `${clientY}px`;
      }
    };
    document.addEventListener("mousemove", handleMouseMove);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const [welcomeRef, welcomeVisible] = useReveal({ threshold: 0.05 });
  const [titleRef, titleVisible] = useReveal({ threshold: 0.05 });
  const [descRef, descVisible] = useReveal({ threshold: 0.05 });
  const [btnsRef, btnsVisible] = useReveal({ threshold: 0.05 });
  const [scrollRef, scrollVisible] = useReveal({ threshold: 0.05 });

  return (
    <section className="hero" id="home">
      <div className="hero-centered-container">
        <span
          ref={welcomeRef}
          id="welcome"
          className={`welcome reveal ${welcomeVisible ? "is-visible" : ""}`}
        >
          MUHAMMAD HUMAYOON — MERN STACK DEVELOPER
        </span>

        <h1
          ref={titleRef}
          className={`reveal ${titleVisible ? "is-visible" : ""}`}
        >
          I build web apps that replace{" "}
          <span className="important">spreadsheets</span> and{" "}
          <span className="important">manual admin work.</span>
        </h1>

        <p
          ref={descRef}
          className={`intro-description reveal ${descVisible ? "is-visible" : ""}`}
        >
          I'm Muhammad Humayoon, a MERN stack developer from Pakistan. I
          help schools, academies, and small businesses manage students,
          fees, bookings, and enquiries with fast, responsive React +
          Node.js applications.
        </p>

        <div className="hero-tech-badges">
          <span className="section-tag"><Code2 size={14} /> School &amp; Academy Systems</span>
          <span className="section-tag"><Cpu size={14} /> React + Node.js + MongoDB</span>
          <span className="section-tag"><Layers size={14} /> Admin Dashboards &amp; Booking Flows</span>
        </div>

        <div
          ref={btnsRef}
          className={`hero-btns reveal ${btnsVisible ? "is-visible" : ""}`}
        >
          <a href="#contactMe" className="hero-btn btn-primary">
            Book a free project discussion <ArrowUpRight />
          </a>

          <a href="#myProjects" className="hero-btn btn-secondary">
            View my work
          </a>
        </div>

        <a
          ref={scrollRef}
          href="#services"
          className={`btn-secondary scroll-about reveal ${scrollVisible ? "is-visible" : ""}`}
        >
          Explore Services <ArrowDown />
        </a>
      </div>
    </section>
  );
}

export default Hero;
