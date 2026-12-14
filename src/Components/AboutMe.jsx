import "./AboutMe.css";
import { useReveal } from "../hooks/useReveal";

function AboutMe() {
const [headingRef, headingVisible] = useReveal();
const [profileRef, profileVisible] = useReveal();
const [infoRef, infoVisible] = useReveal();
const [detailsRef, detailsVisible] = useReveal({ threshold: 0.3 });

return ( <section className="about-me" id="aboutMe">

  {/* Section Heading */}
  <div
    ref={headingRef}
    className={`section-heading reveal ${
      headingVisible ? "is-visible" : ""
    }`}
  >
    <span className="section-tag">
      GET TO KNOW ME
    </span>

    <h2>ABOUT ME</h2>
  </div>

  {/* About Content */}
  <div className="about-content">

    {/* Profile */}
    <div
      ref={profileRef}
      className={`about-profile reveal-left ${
        profileVisible ? "is-visible" : ""
      }`}
    >

      <div className="profile-img">
        <img
          src="me.jpg"
          alt="Muhammad Humayoon - MERN Stack Developer"
        />
      </div>

      <h3 className="profile-name">M. HUMAYOON</h3>

      <span className="role section-tag">
        MERN STACK DEVELOPER
      </span>

      <div className="currently-building section-tag">
        <small>NOW BOOKING</small>
      </div>

      <div>
        <p>Management systems &amp; booking web apps</p>
      </div>

    </div>

    {/* About Information */}
    <div
      ref={infoRef}
      className={`about-info reveal-right ${
        infoVisible ? "is-visible" : ""
      }`}
    >

      <span className="about-label section-tag">
        WHO I AM
      </span>

      <h2>
        Practical web apps your team can{" "}
        <span className="important">
          actually use every day.
        </span>
      </h2>

      <p>
        I build practical web applications, not just landing pages.
        My recent work includes a school management system for
        students, attendance, exams, and fees, an MDCAT preparation portal
        with timed practice drills, and a hotel booking experience.
      </p>

      <p>
        I work with React, TypeScript, Node.js, Express, MongoDB, and
        Supabase (PostgreSQL), and I care
        about clean interfaces, maintainable code, and software that
        non-technical staff can actually use every day.
      </p>

      {/* Information Cards */}
      <div
        ref={detailsRef}
        className={`about-details reveal-stagger ${
          detailsVisible ? "is-visible" : ""
        }`}
      >

        <div className="about-detail">
          <span>BASED IN</span>
          <strong className="important">Pakistan (PKT)</strong>
        </div>

        <div className="about-detail">
          <span>FOCUS</span>
          <strong className="important">Schools, Academies &amp; Small Businesses</strong>
        </div>

        <div className="about-detail">
          <span>AVAILABILITY</span>
          <strong className="important">
            Open to New Projects
          </strong>
        </div>

      </div>

      <a
        href="/Muhammad-Humayoon-Resume.pdf"
        className="btn-primary"
        download
      >
        Download Resume
      </a>

    </div>

  </div>

</section>

);
}

export default AboutMe;
